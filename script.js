/* Kosi Omeke — portfolio interactions */
(function () {
  "use strict";

  const IMG = "images/works/";
  const seq = (prefix, n, extra = []) =>
    [...Array.from({ length: n }, (_, i) => `${prefix}-${String(i + 1).padStart(2, "0")}`), ...extra].map(
      (f) => IMG + f + ".webp"
    );

  // ------------------------------------------------------------------
  // Works. Edit this list to add, remove or reorder pieces.
  // ------------------------------------------------------------------
  const WORKS = [
    {
      title: "Olamma",
      year: "2026",
      material: "fibreglass",
      medium: "Fibreglass",
      dims: "8 × 12 × 18 in (D × W × H)",
      desc:
        "Before today's popular standards of beauty, the people who came before us had their own ways of making themselves look and feel beautiful — facial scarification, cranial modification, stretched ears and other forms of adornment. Olamma honours those ways of expressing and appreciating beauty.",
      images: seq("olamma", 5, ["olamma-06-detail", "olamma-07-detail", "olamma-08-detail"]),
    },
    {
      title: "Echi di Ime",
      subtitle: "Series — Mkpuru (Seed), Agbogho",
      year: "2026",
      material: "wood",
      medium: "Wood and coffee",
      dims: "15.5 × 2.9 × 4 in (H × W × D)",
      desc:
        "Like seeds, our actions, values, choices and the things we nurture today carry the potential to shape lives beyond our own. We are living in the consequences of yesterday while planting the seeds of tomorrow. Mkpuru is the second piece in the Echi di Ime series, following Nwanyi Ajadu.",
      images: seq("echi", 7),
    },
    {
      title: "Nwa ka ibe",
      year: "",
      material: "fibreglass",
      medium: "Fibreglass and metal",
      dims: "7 × 8 × 18 in (W × D × H)",
      desc:
        "A bound, hooded figure lifts the very chain that holds him. Built up in fibreglass and finished to a scarred, bronze-like patina, with steel chain and ring.",
      images: seq("nwakaibe", 7, ["nwakaibe-08-detail", "nwakaibe-09-detail", "nwakaibe-10-detail"]),
    },
    {
      title: "Nkemjika",
      subtitle: "& adorned figures",
      year: "2026",
      material: "wood",
      medium: "Wood, metal and coffee",
      dims: "15.5 × 4.5 × 4.3 in (H × W × D)",
      desc:
        "Women carved in a single upward sweep of wood, stained with coffee and adorned with hand-bent wire — hoop earrings and stacked neck rings that echo traditional adornment.",
      images: seq("adorned", 5, ["adorned-06-signature"]),
    },
    {
      title: "Ndoda",
      year: "",
      material: "fibreglass",
      medium: "Fibreglass",
      dims: "4 × 8 × 12 in (D × W × H)",
      desc:
        "Two figures fused into one body — one carrying, one carried. A study in burden, kinship and what we bear for one another.",
      images: seq("ndoda", 4),
    },
    {
      title: "Untitled",
      subtitle: "Wood, metal and coffee",
      year: "",
      material: "wood",
      medium: "Wood, metal and coffee",
      dims: "",
      desc:
        "An abstracted female form rising from a charred block, the body twisting upward through loops of wire.",
      images: seq("ascent", 4),
    },
    {
      title: "Early works in wood",
      subtitle: "Nwanyi Ajadu (Widow) · Tomorrow's Dilemma",
      year: "2020–21",
      material: "wood",
      medium: "Wood",
      dims: "24 × 7 × 7 in",
      desc:
        "The first carved pieces: Nwanyi Ajadu (Widow), 2020 — which would later open the Echi di Ime series — and Tomorrow's Dilemma, 2021. Totemic, open forms cut directly from the log.",
      images: seq("early-wood", 5),
    },
  ];

  // ------------------------------------------------------------------
  // Render works grid
  // ------------------------------------------------------------------
  const grid = document.getElementById("works");
  WORKS.forEach((w, i) => {
    const btn = document.createElement("button");
    btn.className = "work reveal";
    btn.dataset.material = w.material;
    btn.dataset.index = i;
    btn.setAttribute("aria-label", `Open ${w.title}, ${w.images.length} images`);
    btn.innerHTML = `
      <div class="work__media">
        <img src="${w.images[0]}" alt="${w.title}, ${w.medium}" loading="lazy" />
        ${w.images[1] ? `<img src="${w.images[1]}" alt="" loading="lazy" />` : ""}
        <span class="work__count">${w.images.length} views</span>
      </div>
      <div class="work__body">
        <h3 class="work__title">${w.title}<small>${w.subtitle || w.medium}</small></h3>
        <span class="work__year">${w.year}</span>
      </div>`;
    btn.addEventListener("click", () => openLightbox(i, 0));
    grid.appendChild(btn);
  });

  // ------------------------------------------------------------------
  // Filters
  // ------------------------------------------------------------------
  const filters = document.querySelectorAll(".filter");
  filters.forEach((f) =>
    f.addEventListener("click", () => {
      filters.forEach((x) => {
        x.classList.toggle("is-active", x === f);
        x.setAttribute("aria-selected", x === f);
      });
      const val = f.dataset.filter;
      grid.querySelectorAll(".work").forEach((card) => {
        card.classList.toggle("is-hidden", val !== "all" && card.dataset.material !== val);
      });
    })
  );

  // ------------------------------------------------------------------
  // Lightbox
  // ------------------------------------------------------------------
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbMeta = document.getElementById("lbMeta");
  const lbDesc = document.getElementById("lbDesc");
  const lbCount = document.getElementById("lbCount");
  const lbThumbs = document.getElementById("lbThumbs");
  let cur = { w: 0, i: 0 };
  let lastFocus = null;

  function show() {
    const w = WORKS[cur.w];
    lbImg.classList.add("is-loading");
    lbImg.onload = () => lbImg.classList.remove("is-loading");
    lbImg.src = w.images[cur.i];
    lbImg.alt = `${w.title} — view ${cur.i + 1} of ${w.images.length}`;
    lbCount.textContent = `${String(cur.i + 1).padStart(2, "0")} / ${String(w.images.length).padStart(2, "0")}`;
    lbThumbs.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === cur.i));
  }

  function openLightbox(wi, ii) {
    const w = WORKS[wi];
    cur = { w: wi, i: ii };
    lastFocus = document.activeElement;
    lbTitle.textContent = w.title;
    lbMeta.textContent = [w.medium, w.dims, w.year].filter(Boolean).join(" · ");
    lbDesc.textContent = w.desc;
    lbThumbs.innerHTML = "";
    w.images.forEach((src, k) => {
      const t = document.createElement("button");
      t.setAttribute("aria-label", `View image ${k + 1}`);
      t.innerHTML = `<img src="${src}" alt="" loading="lazy" />`;
      t.addEventListener("click", () => { cur.i = k; show(); });
      lbThumbs.appendChild(t);
    });
    show();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lb.classList.add("is-open"));
    document.getElementById("lbClose").focus();
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => (lb.hidden = true), 300);
    if (lastFocus) lastFocus.focus();
  }

  const step = (d) => {
    const n = WORKS[cur.w].images.length;
    cur.i = (cur.i + d + n) % n;
    show();
  };

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => step(-1));
  document.getElementById("lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__stage")) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  // Swipe on touch devices
  let x0 = null;
  lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });

  // ------------------------------------------------------------------
  // Nav: scrolled state + mobile menu
  // ------------------------------------------------------------------
  const nav = document.querySelector(".nav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
    })
  );

  // ------------------------------------------------------------------
  // Reveal on scroll
  // ------------------------------------------------------------------
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ------------------------------------------------------------------
  // Gentle parallax on the hero collage
  // ------------------------------------------------------------------
  const layers = document.querySelectorAll("[data-parallax]");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (layers.length && !still) {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      layers.forEach((el) => el.style.setProperty("--py", (y * parseFloat(el.dataset.parallax)).toFixed(1) + "px"));
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();

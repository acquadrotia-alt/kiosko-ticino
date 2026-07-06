/* ============================================================
   Chiosco Ticino — interazioni
   ============================================================ */
(function () {
  "use strict";

  const $  = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  /* ---------- header: sfondo su scroll ---------- */
  const header = $("#site-header");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
    toTop.classList.toggle("show", window.scrollY > 600);
  };

  /* ---------- menu mobile ---------- */
  const toggle = $("#nav-toggle");
  const nav = $("#nav");
  const closeNav = () => {
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
  });
  $$("#nav a").forEach(a => a.addEventListener("click", closeNav));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeNav(); });

  /* ---------- back to top ---------- */
  const toTop = $("#to-top");
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- anno corrente ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- orari: evidenzia oggi ---------- */
  const today = new Date().getDay(); // 0 = domenica
  const row = $(`.hours tr[data-day="${today}"]`);
  if (row) row.classList.add("today");

  /* ---------- badge "aperto oggi" nell'hero ---------- */
  const openBadge = $(".hero-badges li:nth-child(2)");
  if (openBadge) {
    if (today === 2) {
      openBadge.innerHTML = '<span class="dot" aria-hidden="true"></span> Oggi chiuso · ci vediamo domani';
    } else {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const isOpen = mins >= 510 && mins < 1140; // 08:30–19:00
      openBadge.innerHTML = isOpen
        ? '<span class="dot" aria-hidden="true"></span> Aperto ora · fino alle 19:00'
        : '<span class="dot" aria-hidden="true"></span> Oggi 08:30 – 19:00';
    }
  }

  /* ---------- menu a schede ---------- */
  const tabs = $$(".menu-tab");
  const panels = $$(".menu-panel");
  const figImgs = $$("[data-cat-img]");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.cat;
      tabs.forEach(t => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("is-active"); tab.setAttribute("aria-selected", "true");
      panels.forEach(p => p.classList.toggle("is-active", p.dataset.cat === cat));
      figImgs.forEach(img => img.classList.toggle("hidden", img.dataset.catImg !== cat));
    });
  });

  /* ---------- nav attiva secondo la sezione ---------- */
  const navLinks = $$('#nav a[href^="#"]');
  const sections = navLinks
    .map(a => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  /* ---------- reveal on scroll ---------- */
  const revealTargets = [
    ".feature", ".about-text", ".about-media", ".section-head",
    ".menu-item", ".menu-figure", ".g-item", ".review", ".info-block", ".contact-map"
  ];
  const revealEls = $$(revealTargets.join(","));
  revealEls.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 60 + "ms";
  });
  const revObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  revealEls.forEach(el => revObs.observe(el));

  /* ---------- lightbox galleria ---------- */
  const items = $$(".g-item");
  const lb = $("#lightbox");
  const lbImg = $("#lb-img");
  const lbCap = $("#lb-cap");
  let idx = 0;

  const openLB = i => {
    idx = (i + items.length) % items.length;
    const btn = items[idx];
    lbImg.src = btn.dataset.full;
    lbImg.alt = btn.dataset.caption || "";
    lbCap.textContent = btn.dataset.caption || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeLB = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  items.forEach((btn, i) => btn.addEventListener("click", () => openLB(i)));
  $("#lb-close").addEventListener("click", closeLB);
  $("#lb-prev").addEventListener("click", () => openLB(idx - 1));
  $("#lb-next").addEventListener("click", () => openLB(idx + 1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") openLB(idx - 1);
    if (e.key === "ArrowRight") openLB(idx + 1);
  });
})();

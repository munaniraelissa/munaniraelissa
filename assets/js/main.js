/* =========================================================
   Munanira Elissa — Portfolio scripts
   Projects are loaded from data/projects.json, so new projects
   can be added from the /admin panel or by editing that file on GitHub.
   ========================================================= */
(function () {
  "use strict";

  const WHATSAPP_NUMBER = "250788565520";

  // ---------- Sticky navbar: shadow + active link ----------
  const navbar = document.getElementById("navbar");
  const navLinks = document.getElementById("navLinks");
  const navToggle = document.getElementById("navToggle");
  const backToTop = document.getElementById("backToTop");
  const links = [...navLinks.querySelectorAll("a:not(.btn)")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 20);
    backToTop.classList.toggle("show", y > 500);

    let current = sections[0];
    for (const s of sections) {
      if (s.offsetTop - 120 <= y) current = s;
    }
    if (window.innerHeight + y >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current.id));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Mobile menu ----------
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- Typing effect ----------
  const words = ["web applications", "mobile apps", "ERP systems", "e-commerce platforms", "IoT solutions", "scalable systems"];
  const typedEl = document.getElementById("typed");
  let wi = 0, ci = words[0].length, deleting = true;
  function type() {
    const word = words[wi];
    typedEl.textContent = word.slice(0, ci);
    if (deleting) {
      ci--;
      if (ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; }
      setTimeout(type, 45);
    } else {
      ci++;
      if (ci > words[wi].length) { deleting = true; setTimeout(type, 1600); return; }
      setTimeout(type, 85);
    }
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTimeout(type, 1800);

  // ---------- Reveal on scroll + counters ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll("[data-count]").forEach(animateCount);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  function observeReveals(root) { root.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el)); }
  observeReveals(document);

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const start = performance.now();
    const dur = 1200;
    (function step(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  // ---------- Projects (from data/projects.json) ----------
  const grid = document.getElementById("projectsGrid");
  const filtersEl = document.getElementById("filters");
  let projects = [];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^(https?:)?\/\//i.test(u || "") || /^[\w./-]+$/.test(u || "") ? u : "#");
  const hostname = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };

  function thumbHtml(p) {
    const fallback = `<div class="thumb-fallback"><div><strong>${esc(p.title)}</strong><small>${esc(p.subtitle || hostname(p.url))}</small></div></div>`;
    return p.image
      ? `<img src="${esc(safeUrl(p.image))}" alt="${esc(p.title)} – ${esc(p.subtitle || p.category || "project")} screenshot" loading="lazy" onerror="this.outerHTML=this.nextElementSibling.innerHTML" /><template>${fallback}</template>`
      : fallback;
  }
  const chips = (list, cls = "") => (list || []).filter(Boolean).map((t) => `<span class="${cls}">${esc(t)}</span>`).join("");

  function card(p, i) {
    const link = p.comingSoon
      ? `<span class="project-soon"><i class="fa-regular fa-clock"></i> Coming soon</span>`
      : p.url
        ? `<a class="project-link" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener">Visit <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`
        : "";
    return `
      <article class="project-card reveal">
        <button class="project-thumb" data-open="${i}" aria-label="View details of ${esc(p.title)}">${thumbHtml(p)}${p.category ? `<span class="project-category">${esc(p.category)}</span>` : ""}<span class="thumb-overlay"><i class="fa-solid fa-expand"></i> View details</span></button>
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          ${p.subtitle ? `<p class="project-subtitle">${esc(p.subtitle)}</p>` : ""}
          <p>${esc(p.description)}</p>
          <div class="tags">${chips(p.tags)}${chips(p.technologies, "tech")}</div>
          <div class="project-actions">
            <button class="project-more" data-open="${i}">View details <i class="fa-solid fa-arrow-right"></i></button>
            ${link}
          </div>
        </div>
      </article>`;
  }

  // ---------- Project details popup ----------
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  let lastFocus = null;

  function openModal(p) {
    const info = [
      p.client && `<li><i class="fa-solid fa-user-tie"></i><div><small>Client</small>${esc(p.client)}</div></li>`,
      p.category && `<li><i class="fa-solid fa-layer-group"></i><div><small>Type</small>${esc(p.category)}</div></li>`,
      p.location && `<li><i class="fa-solid fa-location-dot"></i><div><small>Location</small>${esc(p.location)}</div></li>`,
      p.year && `<li><i class="fa-solid fa-calendar"></i><div><small>Year</small>${esc(p.year)}</div></li>`,
      p.role && `<li><i class="fa-solid fa-code"></i><div><small>My role</small>${esc(p.role)}</div></li>`,
    ].filter(Boolean).join("");
    const features = (p.features || []).filter(Boolean).map((f) => `<li><i class="fa-solid fa-circle-check"></i>${esc(f)}</li>`).join("");
    const tech = chips(p.technologies, "tech");
    modalBody.innerHTML = `
      <div class="modal-thumb">${thumbHtml(p)}</div>
      <div class="modal-content">
        <p class="section-tag">${esc(p.category || "Project")}</p>
        <h3 id="modalTitle">${esc(p.title)}</h3>
        ${p.subtitle ? `<p class="project-subtitle">${esc(p.subtitle)}</p>` : ""}
        <p>${esc(p.details || p.description)}</p>
        ${info ? `<ul class="modal-info">${info}</ul>` : ""}
        ${features ? `<h4>Key Features</h4><ul class="modal-features">${features}</ul>` : ""}
        ${tech ? `<h4>Technologies</h4><div class="tags">${tech}</div>` : ""}
        ${p.tags && p.tags.length ? `<div class="tags">${chips(p.tags)}</div>` : ""}
        ${p.comingSoon ? `<span class="btn btn-outline project-soon-btn"><i class="fa-regular fa-clock"></i> Coming soon</span>` : p.url ? `<a class="btn btn-primary" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> Visit ${esc(hostname(p.url) || "project")}</a>` : ""}
      </div>`;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open]");
    if (btn) openModal(projects[+btn.dataset.open]);
  });

  function render(filter) {
    const items = projects.map((p, i) => [p, i]).filter(([p]) => filter === "All" || p.category === filter);
    grid.innerHTML = items.length ? items.map(([p, i]) => card(p, i)).join("") : `<p class="empty">No projects in this category yet.</p>`;
    observeReveals(grid);
  }

  function renderFilters() {
    const cats = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
    if (cats.length <= 2) { filtersEl.innerHTML = ""; return; }
    filtersEl.innerHTML = cats.map((c, i) => `<button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${esc(c)}">${esc(c)}</button>`).join("");
  }
  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filtersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    render(btn.dataset.filter);
  });

  fetch("data/projects.json", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((data) => {
      projects = (Array.isArray(data) ? data : data.projects || []).filter((p) => p && p.title && p.published !== false);
      const countEl = document.getElementById("projectCount");
      countEl.dataset.count = projects.length;
      if (countEl.closest(".visible")) countEl.textContent = projects.length;
      renderFilters();
      render("All");
    })
    .catch(() => {
      grid.innerHTML = `<p class="empty">Projects could not be loaded. If you opened this file directly, run it through a local server (e.g. VS Code “Live Server”).</p>`;
    });

  // ---------- Contact form -> WhatsApp ----------
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const text = `Hello Elissa, my name is ${f.name.value.trim()}.` +
      (f.subject.value.trim() ? `\nSubject: ${f.subject.value.trim()}` : "") +
      `\n\n${f.message.value.trim()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    f.reset();
  });
})();

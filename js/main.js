/**
 * Tech & Tails — Homepage Dynamic Renderer
 * Loads data/articles.json and powers featured reviews, category filtering, and search.
 * Pure Vanilla ES6 · Zero external dependencies · GitHub Pages compatible
 */

(function () {
  "use strict";

  const ICON_SVGS = {
    monitor: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="12" width="48" height="32" rx="4" fill="currentColor" fill-opacity="0.10"/><path d="M14 38l14-14 9 9 13-13" stroke-opacity="0.65"/><path d="M32 44v8M22 56h20"/>
    </svg>`,
    earbuds: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 14a9 9 0 1 0 6 15l-3 17a5 5 0 0 1-9-3l4-18" fill="currentColor" fill-opacity="0.10"/><path d="M44 14a9 9 0 1 1-6 15l3 17a5 5 0 0 0 9-3l-4-18" fill="currentColor" fill-opacity="0.10"/><circle cx="23" cy="23" r="3"/><circle cx="43" cy="23" r="3"/>
    </svg>`,
    plug: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="16" y="22" width="32" height="32" rx="9" fill="currentColor" fill-opacity="0.10"/><path d="M25 22V10M39 22V10"/><circle cx="26" cy="36" r="2.4" fill="currentColor"/><circle cx="38" cy="36" r="2.4" fill="currentColor"/><path d="M27 46c3 2 7 2 10 0"/>
    </svg>`,
    webcam: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="32" cy="28" r="17" fill="currentColor" fill-opacity="0.10"/><circle cx="32" cy="28" r="8"/><circle cx="32" cy="28" r="3" fill="currentColor"/><path d="M20 52h24M32 45v7"/>
    </svg>`,
    coolingpad: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 22h44l4 26H6l4-26z" fill="currentColor" fill-opacity="0.10"/><circle cx="23" cy="35" r="7"/><circle cx="42" cy="35" r="7"/><path d="M23 30v10M18 35h10M42 30v10M37 35h10" stroke-opacity="0.65"/>
    </svg>`,
    gps: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M32 58S14 42 14 27a18 18 0 0 1 36 0c0 15-18 31-18 31z" fill="currentColor" fill-opacity="0.10"/><ellipse cx="32" cy="31" rx="5" ry="4" fill="currentColor"/><circle cx="23" cy="25" r="2.4" fill="currentColor"/><circle cx="32" cy="21" r="2.6" fill="currentColor"/><circle cx="41" cy="25" r="2.4" fill="currentColor"/>
    </svg>`,
    bottle: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M26 8h12v7l4 6v29a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6V21l4-6V8z" fill="currentColor" fill-opacity="0.10"/><path d="M22 34c6-3 14-3 20 0v8c-6 3-14 3-20 0v-8z" fill="currentColor" fill-opacity="0.18"/><ellipse cx="32" cy="47" rx="4" ry="3"/>
    </svg>`,
    harness: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 12c8 7 20 7 28 0l4 16c-10 6-26 6-36 0l4-16z" fill="currentColor" fill-opacity="0.10"/><path d="M32 18v18M18 42c8 5 20 5 28 0l-3 10H21l-3-10z"/><circle cx="32" cy="30" r="3.4"/>
    </svg>`,
    carrier: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 26a8 8 0 0 1 8-8h28a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V26z" fill="currentColor" fill-opacity="0.10"/><path d="M24 18a8 8 0 0 1 16 0"/><rect x="20" y="28" width="24" height="16" rx="7"/><path d="M26 36h12" stroke-dasharray="3 3"/>
    </svg>`,
    cattoy: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 54L42 18"/><circle cx="46" cy="14" r="7" fill="currentColor" fill-opacity="0.16"/><path d="M42 20c-6 2-8 8-6 13M50 20c3 6 1 12-4 15" stroke-opacity="0.7"/><circle cx="20" cy="48" r="3" fill="currentColor"/>
    </svg>`,
    doorbell: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="22" y="8" width="20" height="48" rx="9" fill="currentColor" fill-opacity="0.10"/><circle cx="32" cy="22" r="6"/><circle cx="32" cy="22" r="2.4" fill="currentColor"/><circle cx="32" cy="44" r="4"/><path d="M14 18a12 12 0 0 1 4-6M50 18a12 12 0 0 0-4-6"/>
    </svg>`,
    powerbank: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="16" y="8" width="32" height="48" rx="9" fill="currentColor" fill-opacity="0.10"/><circle cx="32" cy="26" r="9"/><path d="M34 20l-5 8h5l-3 7 8-10h-5l3-5z" fill="currentColor" fill-opacity="0.25"/><path d="M26 50h12"/>
    </svg>`,
    ledcollar: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 22c8 12 36 12 44 0l-3 12c-10 9-28 9-38 0l-3-12z" fill="currentColor" fill-opacity="0.10"/><circle cx="20" cy="30" r="2.2" fill="currentColor"/><circle cx="32" cy="33" r="2.2" fill="currentColor"/><circle cx="44" cy="30" r="2.2" fill="currentColor"/><path d="M32 38v6"/><circle cx="32" cy="50" r="5"/>
    </svg>`,
    pawwasher: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 14h32l-3 38a6 6 0 0 1-6 5H25a6 6 0 0 1-6-5l-3-38z" fill="currentColor" fill-opacity="0.10"/><path d="M16 24h32" stroke-opacity="0.65"/><ellipse cx="32" cy="42" rx="6" ry="5" fill="currentColor" fill-opacity="0.25"/><circle cx="23" cy="35" r="2.6"/><circle cx="32" cy="32" r="2.8"/><circle cx="41" cy="35" r="2.6"/>
    </svg>`,
    fence: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 54V22M24 54V16M40 54V16M56 54V22"/><path d="M6 30h52M6 44h52" stroke-opacity="0.65"/><ellipse cx="32" cy="42" rx="6" ry="5" fill="currentColor" fill-opacity="0.25"/><circle cx="23" cy="35" r="2.6"/><circle cx="32" cy="32" r="2.8"/><circle cx="41" cy="35" r="2.6"/>
    </svg>`,
    carseat: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 14h24v22H14z" fill="currentColor" fill-opacity="0.10"/><path d="M14 36h36v10H14z"/><path d="M38 14l8 22"/><ellipse cx="26" cy="27" rx="5" ry="4" fill="currentColor" fill-opacity="0.25"/><circle cx="19" cy="21" r="2.2"/><circle cx="26" cy="19" r="2.4"/><circle cx="33" cy="21" r="2.2"/>
    </svg>`,
    meshwifi: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="32" cy="44" r="4" fill="currentColor"/><path d="M20 34a17 17 0 0 1 24 0M13 25a27 27 0 0 1 38 0"/><circle cx="14" cy="52" r="3"/><circle cx="50" cy="52" r="3"/><path d="M17 50l11-4M47 50L36 46" stroke-opacity="0.65"/>
    </svg>`,
    default: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <ellipse cx="32" cy="42" rx="11" ry="9" fill="currentColor" fill-opacity="0.16"/><circle cx="17" cy="30" r="5.5"/><circle cx="26" cy="22" r="6"/><circle cx="38" cy="22" r="6"/><circle cx="47" cy="30" r="5.5"/>
    </svg>`
  };

  const ARROW_SVG = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`;

  const state = {
    articles: [],
    activeCategory: "All",
    searchQuery: ""
  };

  const els = {
    featuredGrid: document.getElementById("featured-grid"),
    articlesGrid: document.getElementById("articles-grid"),
    resultsMeta: document.getElementById("results-meta"),
    searchInput: document.getElementById("article-search"),
    filterButtons: document.querySelectorAll("[data-filter]"),
    navFilterLinks: document.querySelectorAll("[data-nav-filter]"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    siteNav: document.getElementById("site-nav"),
    yearSpan: document.getElementById("current-year")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getCategoryClass(category) {
    return category === "Outdoor & Active Pet Gear" ? "pet" : "tech";
  }

  function getIconSvg(iconKey) {
    return ICON_SVGS[iconKey] || ICON_SVGS.default;
  }

  function getCardImage(item) {
    const slug = (item.url || "").split("/").pop().replace(/\.html$/, "");
    if (!/^[a-z0-9-]+$/.test(slug)) return "";
    return `<img class="card-art-img" src="images/pins/${slug}.svg" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.remove()">`;
  }

  function renderFeatured() {
    if (!els.featuredGrid) return;
    const featured = state.articles.filter((item) => item.featured).slice(0, 3);
    if (!featured.length) {
      els.featuredGrid.innerHTML = "";
      return;
    }

    const [lead, ...secondary] = featured;
    const leadCat = getCategoryClass(lead.category);

    const leadHtml = `
      <a class="featured-card featured-lead" href="${escapeHtml(lead.url)}">
        <div class="card-art card-art--${leadCat}">
          <span class="card-art-label">Editor's Pick</span>
          ${getCardImage(lead)}
          ${getIconSvg(lead.icon)}
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="cat-tag cat-tag--${leadCat}">${escapeHtml(lead.category)}</span>
            <span>${escapeHtml(formatDate(lead.date))}${lead.readTime ? " · " + escapeHtml(lead.readTime) : ""}</span>
          </div>
          <h3>${escapeHtml(lead.title)}</h3>
          <p class="card-summary">${escapeHtml(lead.summary)}</p>
          <span class="card-footer-link">Read full buying guide ${ARROW_SVG}</span>
        </div>
      </a>
    `;

    const secondaryHtml = secondary
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="featured-card featured-sub" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">Featured</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");

    els.featuredGrid.innerHTML = `
      ${leadHtml}
      <div class="featured-secondary-stack">${secondaryHtml}</div>
    `;
  }

  function getFilteredArticles() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.articles.filter((article) => {
      const matchesCat =
        state.activeCategory === "All" || article.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      const haystack = `${article.title} ${article.summary} ${article.category}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderGrid() {
    if (!els.articlesGrid) return;
    const filtered = getFilteredArticles();

    if (els.resultsMeta) {
      const catLabel =
        state.activeCategory === "All" ? "all categories" : state.activeCategory;
      const queryPart = state.searchQuery.trim()
        ? ` matching "${state.searchQuery.trim()}"`
        : "";
      els.resultsMeta.textContent = `Showing ${filtered.length} ${
        filtered.length === 1 ? "review" : "reviews"
      } in ${catLabel}${queryPart}.`;
    }

    if (!filtered.length) {
      els.articlesGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching reviews found</h3>
          <p>Try clearing your search keyword or switching to <strong>All Reviews</strong>.</p>
          <button type="button" class="btn-secondary" id="reset-filters-btn">Show all reviews</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.activeCategory = "All";
          state.searchQuery = "";
          if (els.searchInput) els.searchInput.value = "";
          syncActiveButtons();
          renderGrid();
        });
      }
      return;
    }

    els.articlesGrid.innerHTML = filtered
      .map((item) => {
        const catClass = getCategoryClass(item.category);
        return `
          <a class="article-card" href="${escapeHtml(item.url)}">
            <div class="card-art card-art--${catClass}">
              <span class="card-art-label">${escapeHtml(item.category)}</span>
              ${getCardImage(item)}
              ${getIconSvg(item.icon)}
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="cat-tag cat-tag--${catClass}">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(formatDate(item.date))}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="card-summary">${escapeHtml(item.summary)}</p>
              <span class="card-footer-link">Read full review ${ARROW_SVG}</span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function syncActiveButtons() {
    els.filterButtons.forEach((btn) => {
      const active = btn.getAttribute("data-filter") === state.activeCategory;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    els.navFilterLinks.forEach((link) => {
      const active = link.getAttribute("data-nav-filter") === state.activeCategory;
      link.classList.toggle("active", active);
    });
  }

  function setCategory(category, shouldScroll) {
    state.activeCategory = category;
    syncActiveButtons();
    renderGrid();
    if (shouldScroll) {
      const catalog = document.getElementById("reviews-catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindEvents() {
    els.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.getAttribute("data-filter") || "All", false);
      });
    });

    els.navFilterLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetCat = link.getAttribute("data-nav-filter");
        if (targetCat && els.articlesGrid) {
          event.preventDefault();
          setCategory(targetCat, true);
          if (els.siteNav) els.siteNav.classList.remove("open");
          if (els.mobileMenuBtn) els.mobileMenuBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (els.searchInput) {
      els.searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        renderGrid();
      });
    }

    if (els.mobileMenuBtn && els.siteNav) {
      els.mobileMenuBtn.addEventListener("click", () => {
        const isOpen = els.siteNav.classList.toggle("open");
        els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function applyUrlCategoryParam() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat === "Tech & Gadgets" || cat === "Pet Gear") {
      state.activeCategory = cat;
      syncActiveButtons();
      return true;
    }
    return false;
  }

  async function init() {
    if (els.yearSpan) {
      els.yearSpan.textContent = String(new Date().getFullYear());
    }
    bindEvents();
    const hasParam = applyUrlCategoryParam();

    try {
      const response = await fetch("data/articles.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("articles.json must contain a JSON array");
      }
      state.articles = data.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      renderFeatured();
      renderGrid();
      if (hasParam) {
        const catalog = document.getElementById("reviews-catalog");
        if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (error) {
      if (els.articlesGrid) {
        els.articlesGrid.innerHTML = `
          <div class="empty-state">
            <h3>Unable to load reviews</h3>
            <p>Please serve this site over HTTP (for example via GitHub Pages or <code>python3 -m http.server</code>) so <code>data/articles.json</code> can load properly.</p>
          </div>
        `;
      }
      console.error("Failed to load data/articles.json:", error);
    }
  }

  init();
})();

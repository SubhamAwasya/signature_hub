(function () {
  "use strict";

  const state = {
    activeCategory: "all",
    activeDiet: "all",
    searchQuery: "",
  };

  const tabsEl = document.getElementById("categoryTabs");
  const menuContainer = document.getElementById("menuContainer");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const dietButtons = document.querySelectorAll(".diet-btn");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function renderTabs() {
    const allTab = `<button type="button" role="tab" class="tab-btn ${
      state.activeCategory === "all" ? "active" : ""
    }" data-category="all" aria-selected="${state.activeCategory === "all"}">All Menu</button>`;

    const categoryTabs = MENU_CATEGORIES.map((cat) => {
      const isActive = state.activeCategory === cat.id;
      return `<button type="button" role="tab" class="tab-btn ${
        isActive ? "active" : ""
      }" data-category="${escapeHtml(cat.id)}" aria-selected="${isActive}">${escapeHtml(
        cat.label
      )}</button>`;
    }).join("");

    tabsEl.innerHTML = allTab + categoryTabs;

    tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.category;
        renderTabs();
        renderMenu();
      });
    });
  }

  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      if (state.activeCategory !== "all" && item.category !== state.activeCategory) {
        return false;
      }
      if (state.activeDiet !== "all" && item.diet !== state.activeDiet) {
        return false;
      }
      if (query) {
        const haystack = `${item.name} ${item.description} ${item.tag || ""}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function renderMenu() {
    const filtered = getFilteredItems();

    if (filtered.length === 0) {
      menuContainer.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    const sectionsHtml = MENU_CATEGORIES.map((cat) => {
      const items = filtered.filter((item) => item.category === cat.id);
      if (items.length === 0) return "";

      const cardsHtml = items
        .map((item) => {
          const dietClass = item.diet === "non-veg" ? "non-veg" : "veg";
          const dietLabel = item.diet === "non-veg" ? "Non-vegetarian" : "Vegetarian";
          const tagHtml = item.tag
            ? `<div class="item-tags"><span class="item-tag">${escapeHtml(item.tag)}</span></div>`
            : "";

          return `
            <article class="menu-card">
              <div class="card-top">
                <div class="item-title-wrap">
                  <span class="diet-badge ${dietClass}" title="${dietLabel}" aria-label="${dietLabel}"></span>
                  <h3 class="item-name">${escapeHtml(item.name)}</h3>
                </div>
                <span class="item-price">&#8377;${escapeHtml(String(item.price))}</span>
              </div>
              <p class="item-desc">${escapeHtml(item.description)}</p>
              ${tagHtml}
            </article>
          `;
        })
        .join("");

      const bannerHtml = cat.image
        ? `
          <div class="section-banner">
            <img
              src="${escapeHtml(cat.image)}"
              alt="${escapeHtml(cat.label)}"
              loading="lazy"
              decoding="async"
            />
            <div class="section-banner-overlay">
              <h2 class="section-title">${escapeHtml(cat.label)}</h2>
              <span class="section-subtitle">${escapeHtml(cat.subtitle)}</span>
            </div>
          </div>
        `
        : `
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(cat.label)}</h2>
            <span class="section-subtitle">${escapeHtml(cat.subtitle)}</span>
          </div>
        `;

      return `
        <section class="menu-section" id="section-${escapeHtml(cat.id)}">
          ${bannerHtml}
          <div class="menu-grid">
            ${cardsHtml}
          </div>
        </section>
      `;
    }).join("");

    menuContainer.innerHTML = sectionsHtml;
  }

  searchInput.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    renderMenu();
  });

  dietButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeDiet = btn.dataset.diet;
      dietButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderMenu();
    });
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.activeCategory = "all";
    state.activeDiet = "all";
    state.searchQuery = "";
    searchInput.value = "";
    dietButtons.forEach((b) => b.classList.toggle("active", b.dataset.diet === "all"));
    renderTabs();
    renderMenu();
  });

  renderTabs();
  renderMenu();
})();

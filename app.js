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

  // Detail modal elements
  const detailModal = document.getElementById("itemDetailModal");
  const detailCloseBtn = document.getElementById("detailCloseBtn");
  const detailImage = document.getElementById("detailImage");
  const detailDietBadge = document.getElementById("detailDietBadge");
  const detailCategory = document.getElementById("detailCategory");
  const detailTag = document.getElementById("detailTag");
  const detailName = document.getElementById("detailName");
  const detailDesc = document.getElementById("detailDesc");
  const detailPrice = document.getElementById("detailPrice");

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function getCategory(id) {
    return MENU_CATEGORIES.find((c) => c.id === id);
  }

  function openDetail(item) {
    const cat = getCategory(item.category);
    const imgUrl = item.image || (cat && cat.image) || "";
    detailImage.src = imgUrl;
    detailImage.alt = item.name;
    detailDietBadge.className = `diet-badge ${item.diet === "non-veg" ? "non-veg" : "veg"}`;
    detailCategory.textContent = cat ? cat.label : "";
    detailName.textContent = item.name;
    detailDesc.textContent = item.description || "";
    detailPrice.innerHTML = `&#8377;${escapeHtml(String(item.price))}`;

    if (item.tag) {
      detailTag.textContent = item.tag;
      detailTag.classList.remove("hidden");
    } else {
      detailTag.classList.add("hidden");
    }

    detailModal.classList.remove("hidden");
  }

  function closeDetail() {
    detailModal.classList.add("hidden");
  }

  detailCloseBtn.addEventListener("click", closeDetail);
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDetail();
  });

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
          const itemIndex = MENU_ITEMS.indexOf(item);
          const dietClass = item.diet === "non-veg" ? "non-veg" : "veg";
          const dietLabel = item.diet === "non-veg" ? "Non-vegetarian" : "Vegetarian";
          const imgUrl = item.image || cat.image || "";
          const tagHtml = item.tag
            ? `<span class="item-tag">${escapeHtml(item.tag)}</span>`
            : "";

          return `
            <article class="menu-card" role="button" tabindex="0" data-item-index="${itemIndex}">
              <div class="card-thumb">
                <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async" />
              </div>
              <div class="card-body">
                <div class="card-top">
                  <div class="item-title-wrap">
                    <span class="diet-badge ${dietClass}" title="${dietLabel}" aria-label="${dietLabel}"></span>
                    <h3 class="item-name">${escapeHtml(item.name)}</h3>
                  </div>
                </div>
                <p class="item-desc">${escapeHtml(item.description)}</p>
                <div class="card-bottom">
                  <span class="item-price">&#8377;${escapeHtml(String(item.price))}</span>
                  ${tagHtml}
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      const headerHtml = `
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(cat.label)}</h2>
          <span class="section-subtitle">${escapeHtml(cat.subtitle)}</span>
        </div>
      `;

      return `
        <section class="menu-section" id="section-${escapeHtml(cat.id)}">
          ${headerHtml}
          <div class="menu-grid">
            ${cardsHtml}
          </div>
        </section>
      `;
    }).join("");

    menuContainer.innerHTML = sectionsHtml;

    menuContainer.querySelectorAll(".menu-card").forEach((card) => {
      const open = () => {
        const idx = Number(card.dataset.itemIndex);
        if (MENU_ITEMS[idx]) openDetail(MENU_ITEMS[idx]);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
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

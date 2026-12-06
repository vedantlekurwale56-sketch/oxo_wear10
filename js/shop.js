/* ==========================================================================
   OXO WEAR — Shop Page Filtering, Search, Sorting & Grid Rendering (No Prices)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  const allProducts = await window.OxoStore.fetchProducts();
  const params = new URLSearchParams(window.location.search);

  const state = {
    category: params.get("category") || "All",
    collection: params.get("collection") || "",
    search: params.get("search") || "",
    sort: params.get("sort") || "popular",
    size: "",
    colorQuery: "",
  };

  const categoryPillsEl = document.getElementById("categoryPills");
  const sizeChipsEl = document.getElementById("sizeFilterChips");
  const colorFilterEl = document.getElementById("colorFilterList");
  const searchInput = document.getElementById("shopSearchInput");
  const sortSelect = document.getElementById("shopSortSelect");
  const collectionBanner = document.getElementById("activeCollectionTag");
  const productCountEl = document.getElementById("shopResultCount");
  const gridEl = document.getElementById("shopProductGrid");
  const resetBtn = document.getElementById("resetFiltersBtn");

  if (searchInput) searchInput.value = state.search;
  if (sortSelect) sortSelect.value = state.sort;

  // Render category pills
  if (categoryPillsEl) {
    categoryPillsEl.innerHTML = window.OXO_CATEGORIES.map(
      (cat) => `
      <button type="button" class="pill-btn ${
        state.category.toLowerCase() === cat.toLowerCase() ? "active" : ""
      }" data-cat="${cat}">${cat}</button>
    `
    ).join("");

    categoryPillsEl.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        categoryPillsEl.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilters();
      });
    });
  }

  // Render size filter chips
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  if (sizeChipsEl) {
    sizeChipsEl.innerHTML = sizes
      .map((s) => `<button type="button" class="size-chip" data-size="${s}">${s}</button>`)
      .join("");
    sizeChipsEl.querySelectorAll(".size-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        if (state.size === chip.dataset.size) {
          state.size = "";
          chip.classList.remove("active");
        } else {
          state.size = chip.dataset.size;
          sizeChipsEl.querySelectorAll(".size-chip").forEach((c) => c.classList.remove("active"));
          chip.classList.add("active");
        }
        applyFilters();
      });
    });
  }

  // Render colour filter options matching real OXO WEAR garments
  const paletteFilters = [
    { label: "All Colours", value: "" },
    { label: "Black & Grey", value: "black,grey" },
    { label: "White, Cream & Ivory", value: "white,cream,ivory" },
    { label: "Olive, Taupe & Espresso", value: "olive,taupe,espresso" },
    { label: "Petrol Teal", value: "teal" },
  ];
  if (colorFilterEl) {
    colorFilterEl.innerHTML = paletteFilters
      .map(
        (c, idx) => `
      <button type="button" class="pill-btn ${idx === 0 ? "active" : ""}" style="width:100%;text-align:left;" data-color="${c.value}">
        ${c.label}
      </button>
    `
      )
      .join("");
    colorFilterEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.colorQuery = btn.dataset.color;
        colorFilterEl.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilters();
      });
    });
  }

  function applyFilters() {
    let list = [...allProducts];

    if (state.category && state.category !== "All") {
      list = list.filter((p) => p.category.toLowerCase() === state.category.toLowerCase());
    }
    if (state.collection) {
      list = list.filter((p) => p.collection.toLowerCase() === state.collection.toLowerCase());
      if (collectionBanner) {
        collectionBanner.style.display = "inline-flex";
        collectionBanner.innerHTML = `COLLECTION: ${state.collection} <button type="button" id="clearCollectionBtn" style="margin-left:0.5rem;color:var(--accent-red);font-weight:700;">&times;</button>`;
        document.getElementById("clearCollectionBtn")?.addEventListener("click", () => {
          state.collection = "";
          collectionBanner.style.display = "none";
          applyFilters();
        });
      }
    } else if (collectionBanner) {
      collectionBanner.style.display = "none";
    }

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q)
      );
    }

    if (state.size) {
      list = list.filter((p) => p.sizes.includes(state.size));
    }

    if (state.colorQuery) {
      const keywords = state.colorQuery.split(",");
      list = list.filter((p) =>
        p.colors.some((c) => keywords.some((kw) => c.name.toLowerCase().includes(kw)))
      );
    }

    // Sorting (no price sort)
    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    else if (state.sort === "newest") list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
    else list.sort((a, b) => b.popularity - a.popularity);

    if (productCountEl) {
      productCountEl.textContent = `${list.length} PIECE${list.length === 1 ? "" : "S"}`;
    }

    if (!gridEl) return;
    gridEl.innerHTML = "";

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:4rem 1.5rem;border:1px solid var(--border-subtle);background:var(--bg-secondary);">
          <p style="font-family:var(--font-mono);font-size:0.85rem;letter-spacing:0.16em;color:var(--text-secondary);margin-bottom:1.25rem;">
            NO PIECES MATCH YOUR CURRENT FILTERS
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="emptyResetBtn">Reset All Filters</button>
        </div>
      `;
      document.getElementById("emptyResetBtn")?.addEventListener("click", resetAll);
      return;
    }

    list.forEach((p) => gridEl.appendChild(window.OxoUI.renderProductCard(p)));
    window.OxoUI.initScrollReveal();
  }

  function resetAll() {
    state.category = "All";
    state.collection = "";
    state.search = "";
    state.sort = "popular";
    state.size = "";
    state.colorQuery = "";

    if (searchInput) searchInput.value = "";
    if (sortSelect) sortSelect.value = "popular";

    categoryPillsEl?.querySelectorAll(".pill-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.cat === "All");
    });
    sizeChipsEl?.querySelectorAll(".size-chip").forEach((c) => c.classList.remove("active"));
    colorFilterEl?.querySelectorAll("button").forEach((b, i) => b.classList.toggle("active", i === 0));
    applyFilters();
  }

  searchInput?.addEventListener("input", (e) => {
    state.search = e.target.value;
    applyFilters();
  });

  sortSelect?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    applyFilters();
  });

  resetBtn?.addEventListener("click", resetAll);

  applyFilters();
});

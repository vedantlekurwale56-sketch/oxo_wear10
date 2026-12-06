/* ==========================================================================
   OXO WEAR — Shared UI Shell (Header, Bag Drawer, Search, Footer, Cards)
   ========================================================================== */

(function () {
  const ICONS = {
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    bag: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    arrow: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  };

  function currentPageName() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function showToast(message) {
    let container = document.getElementById("oxo-toasts");
    if (!container) {
      container = document.createElement("div");
      container.id = "oxo-toasts";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 250ms ease";
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function renderHeader() {
    const page = currentPageName();
    const isActive = (target) => (page === target ? "active" : "");

    const headerMount = document.getElementById("site-header-mount");
    if (!headerMount) return;

    headerMount.innerHTML = `
      <div class="announcement-bar">
        OXO WEAR <span>//</span> WEAR YOUR ATTITUDE <span>//</span> GOOD THINGS TAKE TIME
      </div>
      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <div style="display:flex;align-items:center;gap:0.85rem;">
            <button class="icon-btn mobile-menu-btn" id="openMobileMenuBtn" aria-label="Open navigation menu">
              ${ICONS.menu}
            </button>
            <a href="index.html" class="brand-logo">
              <span class="brand-mark"></span>
              <span>OXO</span>
              <span class="brand-sub">WEAR</span>
            </a>
          </div>

          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="index.html" class="nav-link ${isActive("index.html")}">Home</a>
            <a href="shop.html" class="nav-link ${isActive("shop.html")}">Shop</a>
            <a href="about.html" class="nav-link ${isActive("about.html")}">About</a>
            <a href="contact.html" class="nav-link ${isActive("contact.html")}">Contact</a>
          </nav>

          <div class="nav-actions">
            <button class="icon-btn" id="openSearchBtn" aria-label="Search products">
              ${ICONS.search}
            </button>
            <button class="cart-btn" id="openCartBtn" aria-label="Open shopping bag">
              ${ICONS.bag}
              <span class="cart-label">Bag</span>
              <span class="cart-badge" id="navCartCount">0</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Nav Drawer -->
      <div class="mobile-nav-drawer" id="mobileNavDrawer" aria-hidden="true">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="brand-logo"><span class="brand-mark"></span> OXO WEAR</span>
          <button class="icon-btn" id="closeMobileMenuBtn" aria-label="Close navigation menu">${ICONS.close}</button>
        </div>
        <div class="mobile-nav-links">
          <a href="index.html" class="${isActive("index.html")}">Home</a>
          <a href="shop.html" class="${isActive("shop.html")}">Shop All</a>
          <a href="shop.html?category=Half-Zip%20Pullovers">Half-Zips</a>
          <a href="shop.html?category=Knit%20Polos">Knit Polos</a>
          <a href="shop.html?category=Waffle%20Henleys">Waffle Henleys</a>
          <a href="about.html" class="${isActive("about.html")}">About OXO WEAR</a>
          <a href="contact.html" class="${isActive("contact.html")}">Contact</a>
          <a href="cart.html" class="${isActive("cart.html")}">Shopping Bag</a>
        </div>
        <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);letter-spacing:0.14em;">
          OXO WEAR STUDIO // @OXO.WEAR
        </div>
      </div>

      <!-- Global Search Overlay -->
      <div class="search-overlay" id="searchOverlay" aria-hidden="true">
        <div class="search-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
            <span class="eyebrow eyebrow--accent">Search OXO WEAR Archive</span>
            <button class="icon-btn" id="closeSearchBtn" aria-label="Close search">${ICONS.close}</button>
          </div>
          <div class="search-input-wrap">
            ${ICONS.search}
            <input type="text" id="globalSearchInput" placeholder="Search half-zips, knit polos, henleys..." autocomplete="off" />
          </div>
          <div class="search-results-grid" id="globalSearchResults"></div>
        </div>
      </div>

      <!-- Bag Slide-Out Drawer -->
      <div class="drawer-backdrop" id="cartBackdrop"></div>
      <aside class="cart-drawer" id="cartDrawer" aria-label="Shopping Bag">
        <div class="drawer-header">
          <h2 class="drawer-title">Shopping Bag (<span id="drawerCount">0</span>)</h2>
          <button class="icon-btn" id="closeCartBtn" aria-label="Close shopping bag">${ICONS.close}</button>
        </div>
        <div class="drawer-shipping-bar" id="drawerShippingBar"></div>
        <div class="drawer-items" id="drawerItems"></div>
        <div class="drawer-footer">
          <div class="drawer-subtotal">
            <span>TOTAL SELECTED PIECES</span>
            <strong id="drawerTotalPieces">0</strong>
          </div>
          <p style="font-size:0.76rem;color:var(--text-muted);">Submit an order request or enquire directly via WhatsApp.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
            <a href="cart.html" class="btn btn-outline btn-sm">View Bag</a>
            <a href="checkout.html" class="btn btn-primary btn-sm">Request Order</a>
          </div>
        </div>
      </aside>
    `;
  }

  function renderFooter() {
    const footerMount = document.getElementById("site-footer-mount");
    if (!footerMount) return;

    const waUrl = window.OxoStore.buildWhatsAppUrl(
      "Hello OXO WEAR, I would like to enquire about pieces in your collection."
    );

    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo">
                <span class="brand-mark"></span>
                <span>OXO</span>
                <span class="brand-sub">WEAR</span>
              </a>
              <p class="footer-manifesto">
                Wear your attitude. OXO WEAR crafts textured cable-knit half-zips, open-weave polos, and waffle layers
                designed for clean everyday street architecture.
              </p>
              <div style="display:flex;gap:0.65rem;margin-top:1.5rem;">
                <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">WhatsApp Concierge</a>
                <a href="contact.html" class="btn btn-outline btn-sm">Studio Info</a>
              </div>
            </div>

            <div>
              <h3 class="footer-heading">Collections</h3>
              <ul class="footer-links">
                <li><a href="shop.html?category=Half-Zip%20Pullovers">Cable-Knit Half-Zips</a></li>
                <li><a href="shop.html?category=Knit%20Polos">Open-Weave Knit Polos</a></li>
                <li><a href="shop.html?category=Waffle%20Henleys">Waffle-Knit Henleys</a></li>
                <li><a href="shop.html">View All Garments</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">OXO WEAR</h3>
              <ul class="footer-links">
                <li><a href="about.html">Brand Philosophy</a></li>
                <li><a href="shop.html">Studio Catalogue</a></li>
                <li><a href="cart.html">Shopping Bag</a></li>
                <li><a href="checkout.html">Order Request</a></li>
                <li><a href="contact.html">Client Concierge</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Flagship Studio</h3>
              <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.7;">
                OXO WEAR Boutique Studio<br />
                Tue – Sun: 11:00 – 20:00<br />
                Direct WhatsApp &amp; Studio Visits
              </p>
              <p style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);margin-top:0.85rem;">
                concierge@oxowear.com<br />
                IG: @oxo.wear
              </p>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 OXO WEAR STUDIO. ALL RIGHTS RESERVED.</span>
            <span>WEAR YOUR ATTITUDE // GOOD THINGS TAKE TIME</span>
          </div>
        </div>
      </footer>
    `;
  }

  function updateCartDrawer() {
    const cart = window.OxoStore.getCart();
    const count = window.OxoStore.getTotalCount();

    const navBadge = document.getElementById("navCartCount");
    const drawerCount = document.getElementById("drawerCount");
    const drawerTotalPieces = document.getElementById("drawerTotalPieces");
    const shippingBar = document.getElementById("drawerShippingBar");
    const itemsEl = document.getElementById("drawerItems");

    if (navBadge) navBadge.textContent = count;
    if (drawerCount) drawerCount.textContent = count;
    if (drawerTotalPieces) drawerTotalPieces.textContent = `${count} PIECE${count === 1 ? "" : "S"}`;

    if (shippingBar) {
      shippingBar.innerHTML = `
        <div>OXO WEAR STUDIO // DIRECT ENQUIRY &amp; ORDER BAG</div>
        <div class="progress-track"><div class="progress-fill" style="width:${count > 0 ? 100 : 0}%"></div></div>
      `;
    }

    if (!itemsEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div style="text-align:center;padding:3.5rem 1rem;color:var(--text-muted);">
          <p style="font-family:var(--font-mono);font-size:0.78rem;letter-spacing:0.16em;text-transform:uppercase;margin-bottom:1.25rem;">
            Your bag is currently empty
          </p>
          <a href="shop.html" class="btn btn-outline btn-sm">Explore Collection</a>
        </div>
      `;
      return;
    }

    itemsEl.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="drawer-item">
        <a href="product.html?id=${encodeURIComponent(item.id)}">
          <img src="${item.image}" alt="${item.name}" class="drawer-item-img" />
        </a>
        <div class="drawer-item-info">
          <div>
            <div style="display:flex;justify-content:space-between;gap:0.5rem;">
              <a href="product.html?id=${encodeURIComponent(item.id)}" class="drawer-item-title">${item.name}</a>
              <button class="drawer-remove-btn" data-index="${idx}" aria-label="Remove item" style="color:var(--text-muted);">${ICONS.trash}</button>
            </div>
            <div class="drawer-item-variant">Size: ${item.size} &middot; ${item.color}</div>
          </div>
          <div class="drawer-item-controls">
            <div class="qty-stepper">
              <button class="drawer-qty-btn" data-index="${idx}" data-delta="-1" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button class="drawer-qty-btn" data-index="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-secondary);">QTY: ${item.qty}</span>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    itemsEl.querySelectorAll(".drawer-qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.OxoStore.updateQty(Number(btn.dataset.index), Number(btn.dataset.delta));
      });
    });

    itemsEl.querySelectorAll(".drawer-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.OxoStore.removeItem(Number(btn.dataset.index));
        showToast("Removed item from bag");
      });
    });
  }

  function openCartDrawer() {
    document.getElementById("cartDrawer")?.classList.add("open");
    document.getElementById("cartBackdrop")?.classList.add("open");
  }

  function closeCartDrawer() {
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("cartBackdrop")?.classList.remove("open");
  }

  function bindGlobalEvents() {
    const header = document.getElementById("siteHeader");
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 24) header?.classList.add("scrolled");
        else header?.classList.remove("scrolled");
      },
      { passive: true }
    );

    document.getElementById("openCartBtn")?.addEventListener("click", openCartDrawer);
    document.getElementById("closeCartBtn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cartBackdrop")?.addEventListener("click", closeCartDrawer);

    const mobileDrawer = document.getElementById("mobileNavDrawer");
    document.getElementById("openMobileMenuBtn")?.addEventListener("click", () => {
      mobileDrawer?.classList.add("open");
    });
    document.getElementById("closeMobileMenuBtn")?.addEventListener("click", () => {
      mobileDrawer?.classList.remove("open");
    });

    const searchOverlay = document.getElementById("searchOverlay");
    const searchInput = document.getElementById("globalSearchInput");
    const searchResults = document.getElementById("globalSearchResults");

    const renderSearchMatches = (term) => {
      const q = term.trim().toLowerCase();
      const matches = q
        ? window.OXO_PRODUCTS.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.collection.toLowerCase().includes(q)
          )
        : window.OXO_PRODUCTS.slice(0, 4);

      if (!searchResults) return;
      if (matches.length === 0) {
        searchResults.innerHTML = `<p style="color:var(--text-muted);font-family:var(--font-mono);font-size:0.82rem;">No pieces matching "${term}".</p>`;
        return;
      }

      searchResults.innerHTML = matches
        .slice(0, 8)
        .map(
          (p) => `
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-card">
          <div class="product-media"><img src="${p.images[0]}" alt="${p.name}" loading="lazy" /></div>
          <div class="product-info">
            <span class="product-meta-row">${p.category}</span>
            <span class="product-name">${p.name}</span>
          </div>
        </a>
      `
        )
        .join("");
    };

    document.getElementById("openSearchBtn")?.addEventListener("click", () => {
      searchOverlay?.classList.add("open");
      renderSearchMatches("");
      setTimeout(() => searchInput?.focus(), 60);
    });

    document.getElementById("closeSearchBtn")?.addEventListener("click", () => {
      searchOverlay?.classList.remove("open");
    });

    searchInput?.addEventListener("input", (e) => renderSearchMatches(e.target.value));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchOverlay?.classList.remove("open");
        closeCartDrawer();
        mobileDrawer?.classList.remove("open");
      }
    });

    window.addEventListener("oxo:cart-updated", updateCartDrawer);
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
  }

  function renderProductCard(product) {
    const secondaryImg = product.images[1] || product.images[0];
    const badgeClass =
      product.badge === "LIMITED" || product.badge === "NEW"
        ? "product-badge product-badge--accent"
        : "product-badge";

    const card = document.createElement("article");
    card.className = "product-card reveal";
    card.innerHTML = `
      <div class="product-media">
        ${product.badge ? `<span class="${badgeClass}">${product.badge}</span>` : ""}
        <a href="product.html?id=${encodeURIComponent(product.id)}" style="display:block;width:100%;height:100%;">
          <img src="${product.images[0]}" alt="${product.name}" class="img-primary" loading="lazy" />
          <img src="${secondaryImg}" alt="${product.name} alternate view" class="img-secondary" loading="lazy" />
        </a>
        <div class="product-quick-actions">
          <span class="quick-size-label">Quick Add Size</span>
          <div class="quick-sizes">
            ${product.sizes
              .map(
                (sz) =>
                  `<button type="button" class="quick-size-btn" data-size="${sz}" title="Add size ${sz} to bag">${sz}</button>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="product-info">
        <div class="product-meta-row">
          <span>${product.category}</span>
          <span class="product-rating">${ICONS.star} ${product.rating.toFixed(1)} (${product.reviewCount})</span>
        </div>
        <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-name">${product.name}</a>
        <div class="product-bottom-row">
          <span style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.14em;color:var(--text-secondary);text-transform:uppercase;">
            ${product.sku} &middot; View Details
          </span>
          <div class="color-dots" aria-label="Available colours">
            ${product.colors
              .map((c) => `<span class="color-dot" style="background-color:${c.hex}" title="${c.name}"></span>`)
              .join("")}
          </div>
        </div>
      </div>
    `;

    card.querySelectorAll(".quick-size-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.OxoStore.addItem(product, { size: btn.dataset.size });
        showToast(`Added ${product.name} (${btn.dataset.size}) to bag`);
        openCartDrawer();
      });
    });

    return card;
  }

  window.OxoUI = {
    ICONS,
    showToast,
    openCartDrawer,
    closeCartDrawer,
    renderProductCard,
    initScrollReveal,
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    bindGlobalEvents();
    updateCartDrawer();
    initScrollReveal();
  });
})();

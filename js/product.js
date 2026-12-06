/* ==========================================================================
   OXO WEAR — Product Details Page Logic (No Prices)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || window.OXO_PRODUCTS[0].id;
  const products = await window.OxoStore.fetchProducts();
  const product = products.find((p) => p.id === productId) || products[0];

  document.title = `${product.name} | OXO WEAR`;

  let selectedSize = "L";
  let selectedColor = product.colors[0]?.name || "Signature";
  let quantity = 1;

  const breadcrumb = document.getElementById("pdpBreadcrumb");
  if (breadcrumb) {
    breadcrumb.innerHTML = `
      <a href="index.html">HOME</a> /
      <a href="shop.html?category=${encodeURIComponent(product.category)}">${product.category.toUpperCase()}</a> /
      <span style="color:var(--text-primary);">${product.name}</span>
    `;
  }

  document.getElementById("pdpCollection").textContent = `${product.collection} // ${product.sku}`;
  document.getElementById("pdpTitle").textContent = product.name;
  document.getElementById("pdpRating").innerHTML = `${window.OxoUI.ICONS.star} ${product.rating.toFixed(1)} &middot; ${product.reviewCount} Verified Reviews`;
  document.getElementById("pdpDescription").textContent = product.description;

  const specsEl = document.getElementById("pdpSpecs");
  if (specsEl) {
    specsEl.innerHTML = product.specs.map((s) => `<li>${s}</li>`).join("");
  }

  // Gallery
  const mainImg = document.getElementById("pdpMainImage");
  const thumbsEl = document.getElementById("pdpThumbnails");
  if (mainImg && thumbsEl) {
    mainImg.src = product.images[0];
    mainImg.alt = product.name;
    thumbsEl.innerHTML = product.images
      .map(
        (img, idx) => `
      <button type="button" class="pdp-thumb ${idx === 0 ? "active" : ""}" data-src="${img}" aria-label="View angle ${idx + 1}">
        <img src="${img}" alt="${product.name} view ${idx + 1}" />
      </button>
    `
      )
      .join("");

    thumbsEl.querySelectorAll(".pdp-thumb").forEach((btn) => {
      btn.addEventListener("click", () => {
        mainImg.src = btn.dataset.src;
        thumbsEl.querySelectorAll(".pdp-thumb").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  // Size Selector
  const sizesEl = document.getElementById("pdpSizes");
  if (sizesEl) {
    sizesEl.innerHTML = product.sizes
      .map(
        (sz) => `
      <button type="button" class="pdp-size-btn ${sz === selectedSize ? "active" : ""}" data-size="${sz}">${sz}</button>
    `
      )
      .join("");

    sizesEl.querySelectorAll(".pdp-size-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.size;
        sizesEl.querySelectorAll(".pdp-size-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        updateWhatsAppLink();
      });
    });
  }

  // Colour Selector
  const colorsEl = document.getElementById("pdpColors");
  const colorLabel = document.getElementById("selectedColorLabel");
  if (colorLabel) colorLabel.textContent = selectedColor;

  if (colorsEl) {
    colorsEl.innerHTML = product.colors
      .map(
        (c, idx) => `
      <button type="button" class="pdp-color-btn ${idx === 0 ? "active" : ""}" data-color="${c.name}">
        <span class="color-dot" style="background-color:${c.hex};"></span>
        <span>${c.name}</span>
      </button>
    `
      )
      .join("");

    colorsEl.querySelectorAll(".pdp-color-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedColor = btn.dataset.color;
        if (colorLabel) colorLabel.textContent = selectedColor;
        colorsEl.querySelectorAll(".pdp-color-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        updateWhatsAppLink();
      });
    });
  }

  // Quantity Stepper
  const qtyDisplay = document.getElementById("pdpQtyValue");
  document.getElementById("pdpQtyMinus")?.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      qtyDisplay.textContent = quantity;
      updateWhatsAppLink();
    }
  });
  document.getElementById("pdpQtyPlus")?.addEventListener("click", () => {
    if (quantity < 10) {
      quantity++;
      qtyDisplay.textContent = quantity;
      updateWhatsAppLink();
    }
  });

  // WhatsApp Enquiry Link (No Price)
  const waBtn = document.getElementById("pdpWhatsAppBtn");
  function updateWhatsAppLink() {
    if (!waBtn) return;
    const msg = `Hello OXO WEAR, I would like to enquire / order:\n• Piece: ${product.name} (${product.sku})\n• Size: ${selectedSize}\n• Colour: ${selectedColor}\n• Quantity: ${quantity}`;
    waBtn.href = window.OxoStore.buildWhatsAppUrl(msg);
  }
  updateWhatsAppLink();

  // Add to Bag
  document.getElementById("pdpAddToCartBtn")?.addEventListener("click", () => {
    window.OxoStore.addItem(product, {
      size: selectedSize,
      color: selectedColor,
      qty: quantity,
    });
    window.OxoUI.showToast(`Added ${quantity} × ${product.name} (${selectedSize}) to bag`);
    window.OxoUI.openCartDrawer();
  });

  // Size Guide Modal
  const sizeModal = document.getElementById("sizeGuideModal");
  document.getElementById("openSizeGuideBtn")?.addEventListener("click", () => {
    sizeModal?.classList.add("open");
  });
  document.getElementById("closeSizeGuideBtn")?.addEventListener("click", () => {
    sizeModal?.classList.remove("open");
  });
  sizeModal?.addEventListener("click", (e) => {
    if (e.target === sizeModal) sizeModal.classList.remove("open");
  });

  // Related Products
  const relatedGrid = document.getElementById("relatedProductsGrid");
  if (relatedGrid) {
    const sameCat = products.filter((p) => p.id !== product.id && p.category === product.category);
    const others = products.filter((p) => p.id !== product.id && p.category !== product.category);
    const related = [...sameCat, ...others].slice(0, 4);
    related.forEach((p) => relatedGrid.appendChild(window.OxoUI.renderProductCard(p)));
    window.OxoUI.initScrollReveal();
  }
});

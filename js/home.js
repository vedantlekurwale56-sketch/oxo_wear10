/* ==========================================================================
   OXO WEAR — Home Page Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  const products = await window.OxoStore.fetchProducts();

  // 1. Featured Collections
  const collectionsMount = document.getElementById("collectionsGrid");
  if (collectionsMount) {
    collectionsMount.innerHTML = window.OXO_COLLECTIONS.map(
      (col) => `
      <a href="shop.html?collection=${encodeURIComponent(col.id)}" class="collection-card reveal">
        <img src="${col.image}" alt="${col.title}" loading="lazy" />
        <div class="collection-scrim"></div>
        <div class="collection-body">
          <span class="collection-index">${col.index}</span>
          <h3 class="collection-title">${col.title}</h3>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:0.65rem;">${col.subtitle}</p>
          <span class="collection-count">${col.count} &rarr;</span>
        </div>
      </a>
    `
    ).join("");
  }

  // 2. Trending Products
  const trendingMount = document.getElementById("trendingGrid");
  if (trendingMount) {
    const trending = products.filter((p) => p.isTrending).slice(0, 4);
    trending.forEach((p) => trendingMount.appendChild(window.OxoUI.renderProductCard(p)));
  }

  // 3. New Arrivals
  const arrivalsMount = document.getElementById("newArrivalsGrid");
  if (arrivalsMount) {
    const arrivals = products.filter((p) => p.isNew).slice(0, 4);
    arrivals.forEach((p) => arrivalsMount.appendChild(window.OxoUI.renderProductCard(p)));
  }

  // 4. Instagram Lookbook Gallery + Modal
  const igMount = document.getElementById("instagramGrid");
  const lookbookModal = document.getElementById("lookbookModal");
  if (igMount) {
    igMount.innerHTML = window.OXO_LOOKBOOK.map(
      (item, idx) => `
      <button type="button" class="ig-tile reveal" data-lb-index="${idx}" aria-label="View lookbook: ${item.caption}">
        <img src="${item.image}" alt="${item.caption}" loading="lazy" />
        <div class="ig-overlay">
          <span style="color:var(--accent-red);">${item.handle}</span>
          <span style="font-size:0.64rem;color:var(--text-primary);">${item.caption}</span>
          <span style="text-decoration:underline;margin-top:0.25rem;">View Piece</span>
        </div>
      </button>
    `
    ).join("");

    igMount.querySelectorAll(".ig-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const entry = window.OXO_LOOKBOOK[Number(tile.dataset.lbIndex)];
        const prod = window.OxoStore.getProductById(entry.productId);
        if (!lookbookModal || !prod) return;
        document.getElementById("lbModalImg").src = entry.image;
        document.getElementById("lbModalCaption").textContent = entry.caption;
        document.getElementById("lbModalProduct").textContent = prod.name;
        document.getElementById("lbModalLink").href = `product.html?id=${encodeURIComponent(prod.id)}`;
        lookbookModal.classList.add("open");
      });
    });

    document.getElementById("closeLookbookModal")?.addEventListener("click", () => {
      lookbookModal?.classList.remove("open");
    });
    lookbookModal?.addEventListener("click", (e) => {
      if (e.target === lookbookModal) lookbookModal.classList.remove("open");
    });
  }

  // 5. Customer Reviews
  const reviewsMount = document.getElementById("reviewsGrid");
  if (reviewsMount) {
    reviewsMount.innerHTML = window.OXO_REVIEWS.map(
      (rev) => `
      <article class="review-card reveal">
        <div>
          <div class="review-stars" aria-label="${rev.rating} out of 5 stars">${"★".repeat(rev.rating)}</div>
          <p class="review-quote" style="margin-top:1rem;">"${rev.quote}"</p>
        </div>
        <div class="review-author">
          <span>${rev.author}</span>
          <span style="color:var(--text-secondary);">${rev.product}</span>
        </div>
      </article>
    `
    ).join("");
  }

  // 6. Newsletter Form
  const nlForm = document.getElementById("newsletterForm");
  nlForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      window.OxoUI.showToast("Please enter a valid email address.");
      return;
    }
    try {
      await window.OxoStore.subscribeNewsletter(email);
      input.value = "";
      window.OxoUI.showToast("Subscribed to OXO WEAR Drop Alerts.");
    } catch (err) {
      window.OxoUI.showToast(err.message || "Could not subscribe.");
    }
  });

  window.OxoUI.initScrollReveal();
});

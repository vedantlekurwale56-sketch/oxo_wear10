/* ==========================================================================
   OXO WEAR — Shopping Bag Page Logic (No Prices)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const listEl = document.getElementById("cartItemsContainer");
  const summaryEl = document.getElementById("cartSummaryMount");

  function renderCartPage() {
    const summary = window.OxoStore.getSummary();
    const cart = summary.items;

    if (listEl) {
      if (cart.length === 0) {
        listEl.innerHTML = `
          <div style="border:1px solid var(--border-subtle);background:var(--bg-secondary);padding:4rem 2rem;text-align:center;">
            <p class="eyebrow" style="justify-content:center;margin-bottom:1rem;">BAG EMPTY</p>
            <h2 style="font-family:var(--font-display);font-size:2rem;text-transform:uppercase;margin-bottom:1.25rem;">
              YOUR SHOPPING BAG IS EMPTY
            </h2>
            <p style="color:var(--text-secondary);margin-bottom:2rem;">
              Explore our OXO WEAR cable-knit half-zips, open-weave polos, and waffle henleys.
            </p>
            <a href="shop.html" class="btn btn-primary">Explore Collection</a>
          </div>
        `;
      } else {
        listEl.innerHTML = cart
          .map(
            (item, idx) => `
          <div class="cart-row">
            <a href="product.html?id=${encodeURIComponent(item.id)}">
              <img src="${item.image}" alt="${item.name}" />
            </a>
            <div>
              <span style="font-family:var(--font-mono);font-size:0.66rem;color:var(--text-muted);letter-spacing:0.15em;text-transform:uppercase;">
                ${item.category} // ${item.sku}
              </span>
              <a href="product.html?id=${encodeURIComponent(item.id)}" style="display:block;font-size:1.05rem;font-weight:700;margin-block:0.3rem;">
                ${item.name}
              </a>
              <p style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-secondary);">
                Size: ${item.size} &nbsp;|&nbsp; Colour: ${item.color}
              </p>
              <div style="display:flex;align-items:center;gap:1rem;margin-top:1rem;">
                <div class="qty-stepper">
                  <button type="button" class="cart-qty-btn" data-index="${idx}" data-delta="-1" aria-label="Decrease quantity">-</button>
                  <span>${item.qty}</span>
                  <button type="button" class="cart-qty-btn" data-index="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-index="${idx}" style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--text-muted);text-decoration:underline;">
                  Remove
                </button>
              </div>
            </div>
            <div style="text-align:right;font-family:var(--font-mono);font-size:0.85rem;font-weight:700;color:var(--text-secondary);">
              QTY: ${item.qty}
            </div>
          </div>
        `
          )
          .join("");

        listEl.querySelectorAll(".cart-qty-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            window.OxoStore.updateQty(Number(btn.dataset.index), Number(btn.dataset.delta));
          });
        });
        listEl.querySelectorAll(".cart-remove-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            window.OxoStore.removeItem(Number(btn.dataset.index));
            window.OxoUI.showToast("Item removed from bag");
          });
        });
      }
    }

    if (summaryEl) {
      const waLines = cart
        .map((i) => `• ${i.qty}x ${i.name} (${i.sku}, Size ${i.size}, ${i.color})`)
        .join("\n");
      const waMsg =
        cart.length > 0
          ? `Hello OXO WEAR, I would like to request / order these pieces:\n${waLines}\nTotal Pieces: ${summary.totalPieces}`
          : "Hello OXO WEAR, I have a question about sizing and stock.";

      summaryEl.innerHTML = `
        <div class="summary-line"><span>Unique Styles</span><span>${summary.uniqueItems}</span></div>
        <div class="summary-line"><span>Total Garments</span><span>${summary.totalPieces}</span></div>
        <div class="summary-line"><span>Studio Packaging</span><span>INCLUDED</span></div>
        <div class="summary-total"><span>Total Pieces</span><span>${summary.totalPieces}</span></div>
        <a href="checkout.html" class="btn btn-primary btn-full ${cart.length === 0 ? "disabled" : ""}" style="${cart.length === 0 ? "pointer-events:none;opacity:0.45;" : ""}">
          Submit Order Request
        </a>
        <a href="${window.OxoStore.buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener" class="btn btn-outline btn-full">
          Enquire via WhatsApp
        </a>
      `;
    }
  }

  window.addEventListener("oxo:cart-updated", renderCartPage);
  renderCartPage();
});

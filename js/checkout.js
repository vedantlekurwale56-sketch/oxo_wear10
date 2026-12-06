/* ==========================================================================
   OXO WEAR — Order Request / Checkout Validation & Submission (No Prices)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkoutForm");
  const summaryMount = document.getElementById("checkoutSummaryMount");
  const checkoutView = document.getElementById("checkoutMainView");
  const confirmationView = document.getElementById("orderConfirmationView");

  let shippingMethod = "standard";

  function renderSummary() {
    const summary = window.OxoStore.getSummary();
    const cart = summary.items;

    if (!summaryMount) return;
    if (cart.length === 0) {
      summaryMount.innerHTML = `
        <p style="color:var(--text-secondary);font-size:0.9rem;">Your bag is empty.</p>
        <a href="shop.html" class="btn btn-outline btn-full">Return to Shop</a>
      `;
      return;
    }

    summaryMount.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:0.85rem;max-height:310px;overflow-y:auto;padding-bottom:1rem;border-bottom:1px solid var(--border-subtle);">
        ${cart
          .map(
            (item) => `
          <div style="display:grid;grid-template-columns:56px 1fr auto;gap:0.85rem;align-items:center;">
            <img src="${item.image}" alt="${item.name}" style="width:56px;height:72px;object-fit:cover;border:1px solid var(--border-subtle);" />
            <div>
              <div style="font-size:0.82rem;font-weight:600;">${item.name}</div>
              <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-muted);">${item.size} &middot; ${item.color}</div>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.82rem;font-weight:600;">&times; ${item.qty}</div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="summary-line"><span>Unique Styles</span><span>${summary.uniqueItems}</span></div>
      <div class="summary-line"><span>Dispatch Method</span><span>${shippingMethod.toUpperCase()}</span></div>
      <div class="summary-total"><span>Total Pieces</span><span>${summary.totalPieces}</span></div>
    `;
  }

  document.querySelectorAll("[data-shipping]").forEach((card) => {
    card.addEventListener("click", () => {
      shippingMethod = card.dataset.shipping;
      document.querySelectorAll("[data-shipping]").forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      renderSummary();
    });
  });

  function setError(id, msg) {
    const input = document.getElementById(id);
    const errEl = document.getElementById(id + "Error");
    if (input) input.classList.toggle("error", Boolean(msg));
    if (errEl) errEl.textContent = msg || "";
    return !msg;
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const cart = window.OxoStore.getCart();
    if (cart.length === 0) {
      window.OxoUI.showToast("Your bag is empty. Add items before submitting.");
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("shippingAddress").value.trim();
    const city = document.getElementById("city").value.trim();
    const postal = document.getElementById("postalCode").value.trim();
    const country = document.getElementById("country").value.trim();
    const notes = document.getElementById("orderNotes")?.value.trim() || "";

    let valid = true;
    valid = setError("customerName", name.length < 2 ? "Full name is required" : "") && valid;
    valid = setError("customerEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email" : "") && valid;
    valid = setError("customerPhone", phone.length < 7 ? "Valid phone number required" : "") && valid;
    valid = setError("shippingAddress", address.length < 5 ? "Street address required" : "") && valid;
    valid = setError("city", city.length < 2 ? "City is required" : "") && valid;
    valid = setError("postalCode", postal.length < 3 ? "Postal code required" : "") && valid;
    valid = setError("country", country.length < 2 ? "Country is required" : "") && valid;

    if (!valid) {
      window.OxoUI.showToast("Please fix highlighted fields.");
      return;
    }

    const submitBtn = document.getElementById("placeOrderBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "SUBMITTING REQUEST...";

    const totalPieces = window.OxoStore.getTotalCount();

    try {
      const order = await window.OxoStore.submitOrder({
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        shippingAddress: address,
        city,
        postalCode: postal,
        country,
        shippingMethod,
        notes,
        items: cart,
      });

      window.OxoStore.clearCart();
      if (checkoutView) checkoutView.style.display = "none";
      if (confirmationView) {
        confirmationView.style.display = "block";
        document.getElementById("confOrderNumber").textContent = order.orderNumber;
        document.getElementById("confCustomerEmail").textContent = email;
        document.getElementById("confTotalPieces").textContent = `${totalPieces} PIECE${totalPieces === 1 ? "" : "S"}`;
        const waConfirm = document.getElementById("confWhatsAppBtn");
        if (waConfirm) {
          waConfirm.href = window.OxoStore.buildWhatsAppUrl(
            `Hello OXO WEAR, I just submitted order request ${order.orderNumber} (${totalPieces} pieces).`
          );
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      window.OxoUI.showToast(err.message || "Could not submit order request.");
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Order Request";
    }
  });

  renderSummary();
});

/* ==========================================================================
   OXO WEAR — Contact Page Validation & Submission
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const statusBox = document.getElementById("contactSuccessState");
  const waDirectBtn = document.getElementById("contactWhatsAppDirect");

  if (waDirectBtn) {
    waDirectBtn.href = window.OxoStore.buildWhatsAppUrl(
      "Hello OXO WEAR Concierge, I have an enquiry regarding a garment or studio visit."
    );
  }

  function setErr(id, msg) {
    const input = document.getElementById(id);
    const err = document.getElementById(id + "Error");
    if (input) input.classList.toggle("error", Boolean(msg));
    if (err) err.textContent = msg || "";
    return !msg;
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const orderRef = document.getElementById("contactOrderRef").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    let ok = true;
    ok = setErr("contactName", name.length < 2 ? "Please enter your name" : "") && ok;
    ok = setErr("contactEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address" : "") && ok;
    ok = setErr("contactMessage", message.length < 10 ? "Please enter at least 10 characters" : "") && ok;

    if (!ok) return;

    const btn = document.getElementById("contactSubmitBtn");
    btn.disabled = true;
    btn.textContent = "SENDING...";

    try {
      await window.OxoStore.submitContact({ name, email, subject, orderRef, message });
      form.reset();
      if (statusBox) statusBox.style.display = "block";
      window.OxoUI.showToast("Message received by OXO WEAR Concierge.");
    } catch (err) {
      window.OxoUI.showToast(err.message || "Could not send message.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Send Enquiry";
    }
  });
});

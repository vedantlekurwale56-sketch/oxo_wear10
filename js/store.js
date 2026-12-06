/* ==========================================================================
   OXO WEAR — Persistent Bag Store & Python API Client (Catalogue / Enquiry Mode)
   ========================================================================== */

(function () {
  const CART_KEY = "oxo_cart_v1";
  const ORDERS_KEY = "oxo_orders_v1";

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  const Store = {
    getCart() {
      return safeParse(localStorage.getItem(CART_KEY), []);
    },

    saveCart(items) {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
      window.dispatchEvent(new CustomEvent("oxo:cart-updated", { detail: items }));
    },

    addItem(product, options = {}) {
      if (!product) return;
      const size = options.size || "L";
      const color =
        options.color || (product.colors && product.colors[0] ? product.colors[0].name : "Signature");
      const qty = Math.max(1, parseInt(options.qty || 1, 10));

      const cart = this.getCart();
      const existing = cart.find(
        (item) => item.id === product.id && item.size === size && item.color === color
      );

      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({
          id: product.id,
          sku: product.sku,
          name: product.name,
          category: product.category,
          image: product.images[0],
          size,
          color,
          qty,
        });
      }
      this.saveCart(cart);
      return cart;
    },

    updateQty(index, delta) {
      const cart = this.getCart();
      if (!cart[index]) return;
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
      this.saveCart(cart);
    },

    removeItem(index) {
      const cart = this.getCart();
      cart.splice(index, 1);
      this.saveCart(cart);
    },

    clearCart() {
      this.saveCart([]);
    },

    getTotalCount() {
      return this.getCart().reduce((sum, item) => sum + item.qty, 0);
    },

    getSummary() {
      const cart = this.getCart();
      return {
        items: cart,
        uniqueItems: cart.length,
        totalPieces: cart.reduce((sum, item) => sum + item.qty, 0),
      };
    },

    getProductById(id) {
      return window.OXO_PRODUCTS.find((p) => p.id === id) || window.OXO_PRODUCTS[0];
    },

    async fetchProducts(params = {}) {
      try {
        if (window.location.protocol === "file:") throw new Error("Static mode");
        const qs = new URLSearchParams();
        if (params.category && params.category !== "All") qs.set("category", params.category);
        if (params.search) qs.set("search", params.search);
        if (params.sort) qs.set("sort", params.sort);
        if (params.collection) qs.set("collection", params.collection);
        const res = await fetch(`/api/products?${qs.toString()}`);
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        return data.products || window.OXO_PRODUCTS;
      } catch {
        return [...window.OXO_PRODUCTS];
      }
    },

    async submitOrder(orderPayload) {
      try {
        if (window.location.protocol === "file:") throw new Error("Static mode");
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderPayload),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Order request failed");
        }
        return data.order;
      } catch (err) {
        if (
          err.message &&
          !err.message.includes("Failed to fetch") &&
          !err.message.includes("Static mode")
        ) {
          throw err;
        }
        const orderNumber = "OXO-2026-" + Math.random().toString(36).substring(2, 8).toUpperCase();
        const fallbackOrder = {
          orderNumber,
          totalItems: this.getTotalCount(),
          status: "REQUESTED",
          createdAt: new Date().toISOString(),
        };
        const history = safeParse(localStorage.getItem(ORDERS_KEY), []);
        history.push({ ...orderPayload, ...fallbackOrder });
        localStorage.setItem(ORDERS_KEY, JSON.stringify(history));
        return fallbackOrder;
      }
    },

    async submitContact(contactPayload) {
      try {
        if (window.location.protocol === "file:") throw new Error("Static mode");
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(contactPayload),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not send message");
        return data.contact;
      } catch (err) {
        if (
          err.message &&
          !err.message.includes("Failed to fetch") &&
          !err.message.includes("Static mode")
        ) {
          throw err;
        }
        return { id: "local-" + Date.now(), createdAt: new Date().toISOString() };
      }
    },

    async subscribeNewsletter(email) {
      try {
        if (window.location.protocol === "file:") throw new Error("Static mode");
        const res = await fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Invalid email");
        return data;
      } catch (err) {
        if (
          err.message &&
          !err.message.includes("Failed to fetch") &&
          !err.message.includes("Static mode")
        ) {
          throw err;
        }
        return { subscribed: true, email };
      }
    },

    buildWhatsAppUrl(message) {
      const num = window.OXO_CONFIG.whatsappNumber;
      return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
    },
  };

  window.OxoStore = Store;
})();

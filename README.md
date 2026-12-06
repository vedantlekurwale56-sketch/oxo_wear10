# OXO WEAR — Urban Streetwear Catalogue & Studio Website

A luxury urban streetwear website for **OXO WEAR**, built strictly with **HTML5, CSS3, Vanilla JavaScript, and Python 3** (zero Node.js, and catalogue mode with all prices removed).

## Architecture

- **Frontend (`HTML5 / CSS3 / ES6 JS`)**:
  - `index.html`: Editorial Home Page (Full-screen hero `"DEFINE YOUR OWN STYLE."`, Featured Collections, Trending Pieces, New Arrivals, Brand Story, `@OXO.WEAR` Lookbook Gallery + Modal, Customer Reviews, Drop-List Newsletter).
  - `shop.html`: Collection Catalogue with category pills (`Half-Zip Pullovers`, `Knit Polos`, `Waffle Henleys`), size & colour filters, live search, and sorting (`Popularity`, `Newest`, `Top Rated`).
  - `product.html`: Multi-image Garment Details Page with `XS–XXL` size selector, Size Guide modal, colour selection, quantity stepper, Add to Bag, WhatsApp Enquiry, and Related Pieces.
  - `cart.html`: Shopping Bag with quantity updates, item removal, piece count summary, and WhatsApp enquiry.
  - `checkout.html`: Validated Order Request form with dispatch preferences, bag summary, and confirmation receipt (`OXO-2026-XXXXXX`).
  - `about.html`: OXO WEAR Brand Story, Knitwear Philosophy, Mission & Vision.
  - `contact.html`: WhatsApp concierge, Instagram `@oxo.wear`, email `concierge@oxowear.com`, validated enquiry form, and studio details.
- **Backend (`Python 3 + SQLite`)**:
  - `server.py`: Zero-dependency `ThreadingHTTPServer` serving static files + JSON REST endpoints (`/api/health`, `/api/products`, `/api/products/<id>`, `/api/orders`, `/api/contact`, `/api/newsletter`).
  - `database.py`: SQLite layer (`data/oxo_wear.db`) seeding the OXO WEAR garments and persisting order requests, contact inquiries, and newsletter signups.

## Running Locally

```powershell
cd oxo-wear
python server.py
```

Then open **http://127.0.0.1:8000** in your browser (or open `index.html` directly for static mode).

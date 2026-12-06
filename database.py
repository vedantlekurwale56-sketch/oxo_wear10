"""
OXO WEAR — SQLite Database Layer
Zero-dependency Python 3 persistence for products, bag enquiries/orders, contact inquiries, and newsletter subscribers.
"""

import json
import os
import sqlite3
import uuid
from datetime import datetime, timezone

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DB_PATH = os.path.join(DATA_DIR, "oxo_wear.db")


SEED_PRODUCTS = [
    {
        "id": "oxo-cable-halfzip-olive",
        "sku": "OXO-HZ-001",
        "name": "OXO CABLE-KNIT HALF-ZIP (OLIVE MOSS)",
        "category": "Half-Zip Pullovers",
        "collection": "CABLE KNIT ARCHIVE",
        "rating": 4.9,
        "review_count": 142,
        "popularity": 99,
        "badge": "TRENDING",
        "is_new": 1,
        "is_trending": 1,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Olive Moss", "hex": "#4B5343"},
            {"name": "Warm Taupe", "hex": "#8B7D6B"},
            {"name": "Espresso Brown", "hex": "#4A3A31"},
            {"name": "Oatmeal Cream", "hex": "#DDD5C7"},
        ],
        "images": [
            "assets/images/oxo-halfzip-olive.jpg",
            "assets/images/oxo-halfzip-taupe.jpg",
            "assets/images/oxo-halfzip-espresso.jpg",
        ],
        "description": (
            "Signature OXO WEAR textured vertical cable-knit pullover finished with a structured spread collar, "
            "matte metal half-zip placket, and stitched leather-tone crest badge at the chest. Breathable mid-weight "
            "weave engineered for effortless studio layering."
        ),
        "specs": [
            "Textured vertical cable-knit weave",
            "Structured collar with smooth metal half-zip",
            "Tonal chest crest patch detail",
            "Relaxed contemporary streetwear drape",
        ],
    },
    {
        "id": "oxo-cable-halfzip-cream",
        "sku": "OXO-HZ-002",
        "name": "OXO CABLE-KNIT HALF-ZIP (OATMEAL CREAM)",
        "category": "Half-Zip Pullovers",
        "collection": "CABLE KNIT ARCHIVE",
        "rating": 4.9,
        "review_count": 118,
        "popularity": 96,
        "badge": "NEW",
        "is_new": 1,
        "is_trending": 1,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Oatmeal Cream", "hex": "#DDD5C7"},
            {"name": "Warm Taupe", "hex": "#8B7D6B"},
        ],
        "images": [
            "assets/images/oxo-halfzip-cream.jpg",
            "assets/images/oxo-halfzip-taupe-alt.jpg",
        ],
        "description": (
            "Soft oatmeal-cream cable-knit half-zip pullover combining clean resort tailoring with everyday street comfort. "
            "Detailed with a contrast crest emblem and ribbed cuffs for a crisp silhouette."
        ),
        "specs": [
            "Breathable open-cable textured knit",
            "High-collar zip neckline with matte pull",
            "Signature triangular crest emblem",
            "Pre-washed for soft handfeel",
        ],
    },
    {
        "id": "oxo-cable-halfzip-taupe",
        "sku": "OXO-HZ-003",
        "name": "OXO CABLE-KNIT HALF-ZIP (WARM TAUPE)",
        "category": "Half-Zip Pullovers",
        "collection": "CABLE KNIT ARCHIVE",
        "rating": 4.8,
        "review_count": 94,
        "popularity": 92,
        "badge": "TRENDING",
        "is_new": 0,
        "is_trending": 1,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Warm Taupe", "hex": "#8B7D6B"},
            {"name": "Espresso Brown", "hex": "#4A3A31"},
        ],
        "images": [
            "assets/images/oxo-halfzip-taupe.jpg",
            "assets/images/oxo-halfzip-taupe-alt.jpg",
        ],
        "description": (
            "Earthy sand-taupe cable-knit pullover cut in a relaxed straight hem silhouette. Designed to pair effortlessly "
            "with wide-leg denim, tailored trousers, or utility cargos."
        ),
        "specs": [
            "Vertical cable-textured cotton blend",
            "Smooth metallic quarter-zip collar",
            "Reinforced shoulder seams & straight hem",
            "Signature OXO WEAR studio finish",
        ],
    },
    {
        "id": "oxo-cable-halfzip-espresso",
        "sku": "OXO-HZ-004",
        "name": "OXO CABLE-KNIT HALF-ZIP (ESPRESSO BROWN)",
        "category": "Half-Zip Pullovers",
        "collection": "CABLE KNIT ARCHIVE",
        "rating": 4.9,
        "review_count": 87,
        "popularity": 94,
        "badge": "LIMITED",
        "is_new": 1,
        "is_trending": 0,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Espresso Brown", "hex": "#4A3A31"},
            {"name": "Olive Moss", "hex": "#4B5343"},
        ],
        "images": [
            "assets/images/oxo-halfzip-espresso.jpg",
            "assets/images/oxo-halfzip-taupe.jpg",
        ],
        "description": (
            "Deep roasted espresso cable-knit half-zip pullover with rich tonal depth and sculpted collar architecture. "
            "Built for nocturnal layering and elevated smart-streetwear styling."
        ),
        "specs": [
            "Rich espresso-dyed cable-knit texture",
            "Structured polo-style zip collar",
            "Subtle chest badge accent",
            "True-to-size relaxed fit",
        ],
    },
    {
        "id": "oxo-openweave-polo-black",
        "sku": "OXO-PL-001",
        "name": "OXO OPEN-WEAVE TIPPED POLO (MATTE BLACK)",
        "category": "Knit Polos",
        "collection": "OPEN WEAVE POLOS",
        "rating": 5.0,
        "review_count": 176,
        "popularity": 98,
        "badge": "TRENDING",
        "is_new": 1,
        "is_trending": 1,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Matte Black", "hex": "#141416"},
            {"name": "Petrol Teal", "hex": "#165063"},
        ],
        "images": [
            "assets/images/oxo-polo-black.jpg",
            "assets/images/oxo-polo-black-alt.jpg",
        ],
        "description": (
            "Lightweight open-weave crochet knit polo in matte black, accented with crisp white twin-tipped collar and "
            "sleeve cuffs plus tonal matte two-button placket."
        ),
        "specs": [
            "Airy open-weave textured crochet knit",
            "Twin-stripe contrast collar & sleeve trim",
            "Matte two-button placket closure",
            "Breathable all-season street silhouette",
        ],
    },
    {
        "id": "oxo-openweave-polo-teal",
        "sku": "OXO-PL-002",
        "name": "OXO OPEN-WEAVE TIPPED POLO (PETROL TEAL)",
        "category": "Knit Polos",
        "collection": "OPEN WEAVE POLOS",
        "rating": 4.8,
        "review_count": 83,
        "popularity": 90,
        "badge": "NEW",
        "is_new": 1,
        "is_trending": 0,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Petrol Teal", "hex": "#165063"},
            {"name": "Matte Black", "hex": "#141416"},
        ],
        "images": [
            "assets/images/oxo-polo-teal.jpg",
            "assets/images/oxo-polo-black.jpg",
        ],
        "description": (
            "Deep petrol-teal open-knit polo shirt featuring vertical textured ribbing, twin white collar tipping, and "
            "ribbed sleeve edges for a sharp resort-meets-street profile."
        ),
        "specs": [
            "Vertical textured open-mesh knit",
            "Contrast double-tipped knit collar",
            "Ribbed cuff sleeves & two-button neck",
            "Lightweight breathable drape",
        ],
    },
    {
        "id": "oxo-diamond-polo-grey",
        "sku": "OXO-PL-003",
        "name": "OXO DIAMOND-TRIM KNIT POLO (ASH GREY)",
        "category": "Knit Polos",
        "collection": "MONOCHROME CHECK",
        "rating": 4.9,
        "review_count": 129,
        "popularity": 95,
        "badge": "TRENDING",
        "is_new": 0,
        "is_trending": 1,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Ash Grey", "hex": "#7E828A"},
            {"name": "Pure White", "hex": "#EFEFEF"},
        ],
        "images": [
            "assets/images/oxo-polo-grey.jpg",
            "assets/images/oxo-polo-grey-alt.jpg",
        ],
        "description": (
            "Heather ash-grey breathable open-knit polo distinguished by geometric black-and-white diamond jacquard collar "
            "and sleeve bands. Engineered for clean tonal contrast."
        ),
        "specs": [
            "Geometric diamond jacquard collar & cuffs",
            "Open-weave breathable vertical knit",
            "Contrast matte black two-button closure",
            "Relaxed boxy streetwear cut",
        ],
    },
    {
        "id": "oxo-diamond-polo-white",
        "sku": "OXO-PL-004",
        "name": "OXO DIAMOND-TRIM KNIT POLO (PURE WHITE)",
        "category": "Knit Polos",
        "collection": "MONOCHROME CHECK",
        "rating": 4.8,
        "review_count": 105,
        "popularity": 91,
        "badge": "NEW",
        "is_new": 1,
        "is_trending": 0,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Pure White", "hex": "#EFEFEF"},
            {"name": "Ash Grey", "hex": "#7E828A"},
        ],
        "images": [
            "assets/images/oxo-polo-white.jpg",
            "assets/images/oxo-polo-grey.jpg",
        ],
        "description": (
            "Crisp optic-white textured knit polo framed by high-contrast black diamond checker trims at the collar and cuffs. "
            "A standout monochrome piece from the OXO WEAR studio rack."
        ),
        "specs": [
            "Optic-white vertical mesh knit body",
            "Monochrome diamond checker collar & cuff",
            "Two-button placket with dark hardware",
            "Light, airy summer-to-autumn weight",
        ],
    },
    {
        "id": "oxo-waffle-henley-ivory",
        "sku": "OXO-HN-001",
        "name": "OXO WAFFLE-KNIT LONG-SLEEVE HENLEY (IVORY)",
        "category": "Waffle Henleys",
        "collection": "STUDIO ESSENTIALS",
        "rating": 4.9,
        "review_count": 112,
        "popularity": 93,
        "badge": "ESSENTIAL",
        "is_new": 1,
        "is_trending": 1,
        "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
        "colors": [
            {"name": "Warm Ivory", "hex": "#ECE6DA"},
        ],
        "images": [
            "assets/images/oxo-henley-ivory.jpg",
            "assets/images/oxo-henley-ivory-alt.jpg",
        ],
        "description": (
            "Heavy-textured thermal waffle-knit long-sleeve henley in warm ivory featuring a ribbed crew collar, "
            "three-button contrast placket, and curved studio hem."
        ),
        "specs": [
            "Soft micro-waffle thermal cotton knit",
            "Contrast matte black three-button placket",
            "Reinforced ribbed neck & cuff binding",
            "Versatile standalone or layering essential",
        ],
    },
]


def get_connection():
    os.makedirs(DATA_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS products (
            id TEXT PRIMARY KEY,
            sku TEXT NOT NULL,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            collection TEXT NOT NULL,
            rating REAL NOT NULL,
            review_count INTEGER NOT NULL,
            popularity INTEGER NOT NULL,
            badge TEXT,
            is_new INTEGER NOT NULL DEFAULT 0,
            is_trending INTEGER NOT NULL DEFAULT 0,
            sizes_json TEXT NOT NULL,
            colors_json TEXT NOT NULL,
            images_json TEXT NOT NULL,
            description TEXT NOT NULL,
            specs_json TEXT NOT NULL
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            order_number TEXT UNIQUE NOT NULL,
            customer_name TEXT NOT NULL,
            customer_email TEXT NOT NULL,
            customer_phone TEXT NOT NULL,
            shipping_address TEXT NOT NULL,
            city TEXT NOT NULL,
            postal_code TEXT NOT NULL,
            country TEXT NOT NULL,
            shipping_method TEXT NOT NULL,
            notes TEXT,
            total_items INTEGER NOT NULL,
            items_json TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'REQUESTED',
            created_at TEXT NOT NULL
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS contacts (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT NOT NULL,
            order_ref TEXT,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS newsletter (
            id TEXT PRIMARY KEY,
            email TEXT UNIQUE NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )

    cur.execute("SELECT COUNT(*) FROM products")
    if cur.fetchone()[0] == 0:
        for p in SEED_PRODUCTS:
            cur.execute(
                """
                INSERT INTO products (
                    id, sku, name, category, collection,
                    rating, review_count, popularity, badge, is_new, is_trending,
                    sizes_json, colors_json, images_json, description, specs_json
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    p["id"],
                    p["sku"],
                    p["name"],
                    p["category"],
                    p["collection"],
                    p["rating"],
                    p["review_count"],
                    p["popularity"],
                    p["badge"],
                    p["is_new"],
                    p["is_trending"],
                    json.dumps(p["sizes"]),
                    json.dumps(p["colors"]),
                    json.dumps(p["images"]),
                    p["description"],
                    json.dumps(p["specs"]),
                ),
            )

    conn.commit()
    conn.close()


def _row_to_product(row):
    return {
        "id": row["id"],
        "sku": row["sku"],
        "name": row["name"],
        "category": row["category"],
        "collection": row["collection"],
        "rating": row["rating"],
        "reviewCount": row["review_count"],
        "popularity": row["popularity"],
        "badge": row["badge"],
        "isNew": bool(row["is_new"]),
        "isTrending": bool(row["is_trending"]),
        "sizes": json.loads(row["sizes_json"]),
        "colors": json.loads(row["colors_json"]),
        "images": json.loads(row["images_json"]),
        "description": row["description"],
        "specs": json.loads(row["specs_json"]),
    }


def list_products(category=None, search=None, sort="popular", collection=None):
    conn = get_connection()
    cur = conn.cursor()

    query = "SELECT * FROM products WHERE 1=1"
    params = []

    if category and category.lower() != "all":
        query += " AND LOWER(category) = LOWER(?)"
        params.append(category)

    if collection:
        query += " AND LOWER(collection) = LOWER(?)"
        params.append(collection)

    if search:
        query += " AND (LOWER(name) LIKE ? OR LOWER(category) LIKE ? OR LOWER(description) LIKE ? OR LOWER(collection) LIKE ?)"
        term = f"%{search.strip().lower()}%"
        params.extend([term, term, term, term])

    sort_map = {
        "popular": "popularity DESC, review_count DESC",
        "rating": "rating DESC, review_count DESC",
        "newest": "is_new DESC, popularity DESC",
    }
    order_clause = sort_map.get(sort, "popularity DESC")
    query += f" ORDER BY {order_clause}"

    cur.execute(query, params)
    rows = cur.fetchall()
    conn.close()
    return [_row_to_product(r) for r in rows]


def get_product(product_id):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM products WHERE id = ?", (product_id,))
    row = cur.fetchone()
    conn.close()
    return _row_to_product(row) if row else None


def create_order(payload):
    conn = get_connection()
    cur = conn.cursor()
    order_id = str(uuid.uuid4())
    short_code = uuid.uuid4().hex[:6].upper()
    order_number = f"OXO-2026-{short_code}"
    created_at = datetime.now(timezone.utc).isoformat()
    total_items = sum(int(i.get("qty", 1)) for i in payload["items"])

    cur.execute(
        """
        INSERT INTO orders (
            id, order_number, customer_name, customer_email, customer_phone,
            shipping_address, city, postal_code, country, shipping_method,
            notes, total_items, items_json, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'REQUESTED', ?)
        """,
        (
            order_id,
            order_number,
            payload["customerName"],
            payload["customerEmail"],
            payload["customerPhone"],
            payload["shippingAddress"],
            payload["city"],
            payload["postalCode"],
            payload["country"],
            payload["shippingMethod"],
            payload.get("notes", ""),
            total_items,
            json.dumps(payload["items"]),
            created_at,
        ),
    )
    conn.commit()
    conn.close()
    return {
        "orderId": order_id,
        "orderNumber": order_number,
        "totalItems": total_items,
        "status": "REQUESTED",
        "createdAt": created_at,
    }


def save_contact(payload):
    conn = get_connection()
    cur = conn.cursor()
    contact_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc).isoformat()
    cur.execute(
        """
        INSERT INTO contacts (id, name, email, subject, order_ref, message, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            contact_id,
            payload["name"],
            payload["email"],
            payload["subject"],
            payload.get("orderRef", ""),
            payload["message"],
            created_at,
        ),
    )
    conn.commit()
    conn.close()
    return {"id": contact_id, "createdAt": created_at}


def save_newsletter(email):
    conn = get_connection()
    cur = conn.cursor()
    sub_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc).isoformat()
    cur.execute(
        "INSERT OR IGNORE INTO newsletter (id, email, created_at) VALUES (?, ?, ?)",
        (sub_id, email.lower().strip(), created_at),
    )
    conn.commit()
    conn.close()
    return {"subscribed": True, "email": email.lower().strip()}

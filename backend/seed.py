"""Seed the database from seed/seed-products.json.

Drops all data and reloads. Run with: uv run python backend/seed.py
"""
import json
import os
import sys
from pathlib import Path

# Allow running from repo root
sys.path.insert(0, str(Path(__file__).parent.parent))

from backend.app.db import engine, init_db, metadata, order_lines, orders, products

SEED_FILE = Path(__file__).parent.parent / "seed" / "seed-products.json"


def seed():
    init_db()
    data = json.loads(SEED_FILE.read_text(encoding="utf-8"))

    with engine.begin() as conn:
        # Clear everything
        conn.execute(order_lines.delete())
        conn.execute(orders.delete())
        conn.execute(products.delete())

        # Insert products
        for p in data["products"]:
            conn.execute(
                products.insert().values(
                    id=p["id"],
                    name=p["name"],
                    category=p["category"],
                    grade=p["grade"],
                    battery=p.get("battery"),
                    price=p["price"],
                    stock=p["stock"],
                    description=p.get("description"),
                    image=p.get("image"),
                )
            )

    print(f"Seeded {len(data['products'])} products. Orders cleared.")


if __name__ == "__main__":
    seed()

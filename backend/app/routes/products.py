"""Product CRUD routes."""
import uuid
from typing import Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy import select

from backend.app.db import engine, products

router = APIRouter(prefix="/api/products", tags=["products"])


class ProductIn(BaseModel):
    name: str
    category: str
    grade: str
    battery: Optional[int] = None
    price: int
    stock: int
    description: Optional[str] = None
    image: Optional[str] = None


def row_to_dict(row):
    return dict(row._mapping)


@router.get("")
def list_products(
    search: Optional[str] = None,
    category: Optional[str] = None,
    grade: Optional[str] = None,
):
    stmt = select(products)
    if search:
        stmt = stmt.where(products.c.name.ilike(f"%{search}%"))
    if category:
        stmt = stmt.where(products.c.category == category)
    if grade:
        stmt = stmt.where(products.c.grade == grade)
    with engine.connect() as conn:
        rows = conn.execute(stmt).fetchall()
    return [row_to_dict(r) for r in rows]


@router.get("/{product_id}")
def get_product(product_id: str):
    stmt = select(products).where(products.c.id == product_id)
    with engine.connect() as conn:
        row = conn.execute(stmt).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    return row_to_dict(row)


@router.post("", status_code=201)
def create_product(body: ProductIn):
    new_id = f"p{uuid.uuid4().hex[:8]}"
    with engine.begin() as conn:
        conn.execute(
            products.insert().values(
                id=new_id,
                name=body.name,
                category=body.category,
                grade=body.grade,
                battery=body.battery,
                price=body.price,
                stock=body.stock,
                description=body.description,
                image=body.image,
            )
        )
    return {"id": new_id}


@router.put("/{product_id}")
def update_product(product_id: str, body: ProductIn):
    stmt = select(products).where(products.c.id == product_id)
    with engine.connect() as conn:
        row = conn.execute(stmt).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    with engine.begin() as conn:
        conn.execute(
            products.update()
            .where(products.c.id == product_id)
            .values(
                name=body.name,
                category=body.category,
                grade=body.grade,
                battery=body.battery,
                price=body.price,
                stock=body.stock,
                description=body.description,
                image=body.image,
            )
        )
    return {"ok": True}

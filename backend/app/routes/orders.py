"""Order routes."""
import uuid
from datetime import datetime, timezone
from typing import List

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy import select

from backend.app.db import engine, order_lines, orders, products
from backend.app.rules.shipping import calculate_total
from backend.app.rules.stock import StockError, validate_purchase

router = APIRouter(prefix="/api/orders", tags=["orders"])


class OrderLineIn(BaseModel):
    product_id: str
    quantity: int


class OrderIn(BaseModel):
    customer_name: str
    customer_phone: str
    customer_email: str
    customer_address: str
    lines: List[OrderLineIn]


def row_to_dict(row):
    return dict(row._mapping)


@router.get("")
def list_orders():
    stmt = select(orders).order_by(orders.c.created_at.desc())
    with engine.connect() as conn:
        order_rows = conn.execute(stmt).fetchall()
        result = []
        for o in order_rows:
            od = row_to_dict(o)
            # Serialize datetime
            if isinstance(od.get("created_at"), datetime):
                od["created_at"] = od["created_at"].isoformat()
            lines_stmt = select(order_lines).where(order_lines.c.order_id == o.id)
            od["lines"] = [row_to_dict(l) for l in conn.execute(lines_stmt).fetchall()]
            result.append(od)
    return result


@router.get("/{order_id}")
def get_order(order_id: str):
    stmt = select(orders).where(orders.c.id == order_id)
    with engine.connect() as conn:
        row = conn.execute(stmt).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Order not found")
        od = row_to_dict(row)
        if isinstance(od.get("created_at"), datetime):
            od["created_at"] = od["created_at"].isoformat()
        lines_stmt = select(order_lines).where(order_lines.c.order_id == order_id)
        od["lines"] = [row_to_dict(l) for l in conn.execute(lines_stmt).fetchall()]
    return od


@router.post("", status_code=201)
def create_order(body: OrderIn):
    if not body.customer_name.strip():
        raise HTTPException(status_code=422, detail="Name is required")
    if not body.customer_phone.strip():
        raise HTTPException(status_code=422, detail="Phone is required")
    if not body.customer_email.strip():
        raise HTTPException(status_code=422, detail="Email is required")
    if not body.customer_address.strip():
        raise HTTPException(status_code=422, detail="Address is required")
    if not body.lines:
        raise HTTPException(status_code=422, detail="Cart is empty")

    order_id = f"TO-{uuid.uuid4().hex[:8].upper()}"

    with engine.begin() as conn:
        subtotal = 0
        resolved_lines = []
        for line in body.lines:
            stmt = select(products).where(products.c.id == line.product_id)
            product = conn.execute(stmt).fetchone()
            if not product:
                raise HTTPException(
                    status_code=404, detail=f"Product {line.product_id} not found"
                )
            try:
                validate_purchase(product.stock, line.quantity)
            except StockError as e:
                raise HTTPException(status_code=400, detail=str(e))

            line_total = product.price * line.quantity
            subtotal += line_total
            resolved_lines.append(
                {
                    "product_id": line.product_id,
                    "product_name": product.name,
                    "quantity": line.quantity,
                    "unit_price": product.price,
                }
            )

        totals = calculate_total(subtotal)

        conn.execute(
            orders.insert().values(
                id=order_id,
                customer_name=body.customer_name,
                customer_phone=body.customer_phone,
                customer_email=body.customer_email,
                customer_address=body.customer_address,
                shipping_fee=totals["shipping_fee"],
                total=totals["total"],
                status="New",
                created_at=datetime.now(timezone.utc),
            )
        )

        for rl in resolved_lines:
            conn.execute(
                order_lines.insert().values(
                    order_id=order_id,
                    product_id=rl["product_id"],
                    product_name=rl["product_name"],
                    quantity=rl["quantity"],
                    unit_price=rl["unit_price"],
                )
            )

        # Decrease stock
        for rl in resolved_lines:
            conn.execute(
                products.update()
                .where(products.c.id == rl["product_id"])
                .values(stock=products.c.stock - rl["quantity"])
            )

    return {
        "order_id": order_id,
        "subtotal": totals["subtotal"],
        "shipping_fee": totals["shipping_fee"],
        "total": totals["total"],
    }

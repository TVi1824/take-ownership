"""Database engine and table definitions using SQLAlchemy Core."""
import os
from pathlib import Path

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    MetaData,
    String,
    Table,
    create_engine,
    func,
)

# Use a separate DB for tests
_test_mode = os.environ.get("TESTING") == "1"
_db_path = Path(__file__).parent.parent.parent / ("test.db" if _test_mode else "data.db")

DATABASE_URL = f"sqlite:///{_db_path}"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
metadata = MetaData()

products = Table(
    "products",
    metadata,
    Column("id", String, primary_key=True),
    Column("name", String, nullable=False),
    Column("category", String, nullable=False),
    Column("grade", String, nullable=False),
    Column("battery", Integer, nullable=True),
    Column("price", Integer, nullable=False),
    Column("stock", Integer, nullable=False, default=0),
    Column("description", String, nullable=True),
    Column("image", String, nullable=True),
)

orders = Table(
    "orders",
    metadata,
    Column("id", String, primary_key=True),
    Column("customer_name", String, nullable=False),
    Column("customer_phone", String, nullable=False),
    Column("customer_email", String, nullable=False),
    Column("customer_address", String, nullable=False),
    Column("shipping_fee", Integer, nullable=False, default=0),
    Column("total", Integer, nullable=False),
    Column("status", String, nullable=False, default="New"),
    Column("created_at", DateTime, server_default=func.now()),
)

order_lines = Table(
    "order_lines",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("order_id", String, ForeignKey("orders.id"), nullable=False),
    Column("product_id", String, ForeignKey("products.id"), nullable=False),
    Column("product_name", String, nullable=False),
    Column("quantity", Integer, nullable=False),
    Column("unit_price", Integer, nullable=False),
)


def init_db():
    metadata.create_all(engine)

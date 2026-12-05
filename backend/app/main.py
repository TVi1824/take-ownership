"""FastAPI application entry point."""
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from backend.app.db import init_db
from backend.app.routes.orders import router as orders_router
from backend.app.routes.products import router as products_router
from backend.seed import seed as run_seed

SEED_DIR = Path(__file__).parent.parent.parent / "seed"

app = FastAPI(title="Take Ownership API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products_router)
app.include_router(orders_router)

# Serve seed images
if SEED_DIR.exists():
    app.mount("/images", StaticFiles(directory=str(SEED_DIR / "images")), name="images")


@app.on_event("startup")
def startup():
    init_db()
    # Auto-seed if DB is empty
    from sqlalchemy import func, select
    from backend.app.db import engine, products

    with engine.connect() as conn:
        count = conn.execute(select(func.count()).select_from(products)).scalar()
    if count == 0:
        run_seed()


@app.get("/api/health")
def health():
    return {"status": "ok"}

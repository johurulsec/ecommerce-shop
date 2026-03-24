from __future__ import annotations

from fastapi import APIRouter

from ..repository import list_products
from ..serializers import row_to_product

router = APIRouter(prefix="/api", tags=["catalog"])


@router.get("/health")
def health_check() -> dict:
    return {"status": "ok", "database": "freshcart.db"}


@router.get("/products")
def get_products() -> list[dict]:
    return [row_to_product(row) for row in list_products()]

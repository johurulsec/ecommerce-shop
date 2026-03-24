from __future__ import annotations

from fastapi import APIRouter

from ..repository import create_order_record, list_products
from ..schemas import Order, OrderCreate
from ..serializers import row_to_order, row_to_product

router = APIRouter(prefix="/api", tags=["catalog"])


@router.get("/health")
def health_check() -> dict:
    return {"status": "ok", "database": "freshcart.db"}


@router.get("/products")
def get_products() -> list[dict]:
    return [row_to_product(row) for row in list_products()]


@router.post("/orders", response_model=Order, status_code=201)
def create_order(payload: OrderCreate) -> dict:
    return row_to_order(create_order_record(payload.model_dump()))

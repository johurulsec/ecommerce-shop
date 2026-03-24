from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Response

from ..auth import require_admin
from ..repository import (
    create_product_record,
    delete_product_record,
    get_dashboard_summary,
    list_orders,
    update_order_status_record,
    update_product_record,
)
from ..schemas import OrderStatusUpdate, Product, ProductIn
from ..serializers import row_to_order, row_to_product

router = APIRouter(prefix="/api", tags=["admin"], dependencies=[Depends(require_admin)])


@router.get("/orders")
def get_orders() -> list[dict]:
    return [row_to_order(row) for row in list_orders()]


@router.put("/orders/{order_id}")
def update_order_status(order_id: int, payload: OrderStatusUpdate) -> dict:
    row = update_order_status_record(order_id, payload.status)
    if not row:
        raise HTTPException(status_code=404, detail="Order not found")
    return row_to_order(row)


@router.get("/dashboard")
def get_dashboard() -> dict:
    metrics, categories, recent_orders = get_dashboard_summary()
    return {
        "metrics": {
            "total_products": metrics["total_products"],
            "active_products": metrics["active_products"],
            "total_orders": metrics["total_orders"],
            "revenue": metrics["revenue"],
            "low_stock": metrics["low_stock"],
        },
        "categories": [row["category"] for row in categories],
        "recent_orders": [row_to_order(row) for row in recent_orders],
    }


@router.post("/products", response_model=Product, status_code=201)
def create_product(payload: ProductIn) -> dict:
    return row_to_product(create_product_record(payload.model_dump()))


@router.put("/products/{product_id}", response_model=Product)
def update_product(product_id: int, payload: ProductIn) -> dict:
    row = update_product_record(product_id, payload.model_dump())
    if not row:
        raise HTTPException(status_code=404, detail="Product not found")
    return row_to_product(row)


@router.delete("/products/{product_id}", status_code=204)
def delete_product(product_id: int) -> Response:
    deleted = delete_product_record(product_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Product not found")
    return Response(status_code=204)

from __future__ import annotations

import sqlite3

from .schemas import UserPublic


def serialize_user_row(user: sqlite3.Row) -> UserPublic:
    return UserPublic(
        id=user["id"],
        name=user["name"],
        email=user["email"],
        role=user["role"],
    )


def row_to_product(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "name": row["name"],
        "category": row["category"],
        "unit": row["unit"],
        "price": row["price"],
        "old_price": row["old_price"],
        "stock": row["stock"],
        "rating": row["rating"],
        "badge": row["badge"],
        "image": row["image"],
        "status": row["status"],
    }


def row_to_order(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "customer": row["customer"],
        "location": row["location"],
        "items": row["items"],
        "total": row["total"],
        "payment_method": row["payment_method"],
        "product_names": row["product_names"] if "product_names" in row.keys() else None,
        "product_categories": row["product_categories"] if "product_categories" in row.keys() else None,
        "status": row["status"],
        "created_at": row["created_at"],
    }

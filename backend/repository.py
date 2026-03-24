from __future__ import annotations

import sqlite3

from .database import db_lock, get_connection


def get_user_by_email(email: str) -> sqlite3.Row | None:
    connection = get_connection()
    try:
        return connection.execute(
            "SELECT id, name, email, password_hash, role FROM users WHERE email = ?",
            (email,),
        ).fetchone()
    finally:
        connection.close()


def get_user_by_id(user_id: int) -> sqlite3.Row | None:
    connection = get_connection()
    try:
        return connection.execute(
            "SELECT id, name, email, password_hash, role FROM users WHERE id = ?",
            (user_id,),
        ).fetchone()
    finally:
        connection.close()


def create_user(name: str, email: str, password_hash: str, role: str = "customer") -> sqlite3.Row:
    with db_lock:
        connection = get_connection()
        try:
            cursor = connection.execute(
                """
                INSERT INTO users (name, email, password_hash, role)
                VALUES (?, ?, ?, ?)
                """,
                (name, email, password_hash, role),
            )
            connection.commit()
            return connection.execute(
                "SELECT id, name, email, password_hash, role FROM users WHERE id = ?",
                (cursor.lastrowid,),
            ).fetchone()
        finally:
            connection.close()


def list_products() -> list[sqlite3.Row]:
    connection = get_connection()
    try:
        return connection.execute(
            """
            SELECT id, name, category, unit, price, old_price, stock, rating, badge, image, status
            FROM products
            ORDER BY id
            """
        ).fetchall()
    finally:
        connection.close()


def create_product_record(payload: dict) -> sqlite3.Row:
    with db_lock:
        connection = get_connection()
        try:
            cursor = connection.execute(
                """
                INSERT INTO products (
                    name, category, unit, price, old_price, stock, rating, badge, image, status
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    payload["name"],
                    payload["category"],
                    payload["unit"],
                    payload["price"],
                    payload["old_price"],
                    payload["stock"],
                    payload["rating"],
                    payload["badge"],
                    payload["image"],
                    payload["status"],
                ),
            )
            connection.commit()
            return connection.execute(
                """
                SELECT id, name, category, unit, price, old_price, stock, rating, badge, image, status
                FROM products
                WHERE id = ?
                """,
                (cursor.lastrowid,),
            ).fetchone()
        finally:
            connection.close()


def update_product_record(product_id: int, payload: dict) -> sqlite3.Row | None:
    with db_lock:
        connection = get_connection()
        try:
            cursor = connection.execute(
                """
                UPDATE products
                SET name = ?, category = ?, unit = ?, price = ?, old_price = ?, stock = ?,
                    rating = ?, badge = ?, image = ?, status = ?
                WHERE id = ?
                """,
                (
                    payload["name"],
                    payload["category"],
                    payload["unit"],
                    payload["price"],
                    payload["old_price"],
                    payload["stock"],
                    payload["rating"],
                    payload["badge"],
                    payload["image"],
                    payload["status"],
                    product_id,
                ),
            )
            if cursor.rowcount == 0:
                return None
            connection.commit()
            return connection.execute(
                """
                SELECT id, name, category, unit, price, old_price, stock, rating, badge, image, status
                FROM products
                WHERE id = ?
                """,
                (product_id,),
            ).fetchone()
        finally:
            connection.close()


def delete_product_record(product_id: int) -> bool:
    with db_lock:
        connection = get_connection()
        try:
            cursor = connection.execute("DELETE FROM products WHERE id = ?", (product_id,))
            deleted = cursor.rowcount > 0
            if deleted:
                connection.commit()
            return deleted
        finally:
            connection.close()


def list_orders() -> list[sqlite3.Row]:
    connection = get_connection()
    try:
        return connection.execute(
            """
            SELECT id, customer, location, items, total, payment_method, product_names, product_categories, status, created_at
            FROM orders
            ORDER BY created_at DESC, id DESC
            """
        ).fetchall()
    finally:
        connection.close()


def update_order_status_record(order_id: int, status: str) -> sqlite3.Row | None:
    with db_lock:
        connection = get_connection()
        try:
            cursor = connection.execute(
                "UPDATE orders SET status = ? WHERE id = ?",
                (status, order_id),
            )
            if cursor.rowcount == 0:
                return None
            connection.commit()
            return connection.execute(
                """
                SELECT id, customer, location, items, total, payment_method, product_names, product_categories, status, created_at
                FROM orders
                WHERE id = ?
                """,
                (order_id,),
            ).fetchone()
        finally:
            connection.close()


def create_order_record(payload: dict) -> sqlite3.Row:
    from datetime import datetime, timezone

    with db_lock:
        connection = get_connection()
        try:
            cursor = connection.execute(
                """
                INSERT INTO orders (customer, location, items, total, payment_method, product_names, product_categories, status, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    payload["customer"],
                    payload["location"],
                    payload["items"],
                    payload["total"],
                    payload.get("payment_method", "cod"),
                    payload.get("product_names"),
                    payload.get("product_categories"),
                    "processing",
                    datetime.now(timezone.utc).isoformat(),
                ),
            )
            connection.commit()
            return connection.execute(
                """
                SELECT id, customer, location, items, total, payment_method, product_names, product_categories, status, created_at
                FROM orders
                WHERE id = ?
                """,
                (cursor.lastrowid,),
            ).fetchone()
        finally:
            connection.close()


def get_dashboard_summary() -> tuple[sqlite3.Row, list[sqlite3.Row], list[sqlite3.Row]]:
    connection = get_connection()
    try:
        metrics = connection.execute(
            """
            SELECT
                (SELECT COUNT(*) FROM products) AS total_products,
                (SELECT COUNT(*) FROM products WHERE status = 'active') AS active_products,
                (SELECT COUNT(*) FROM orders) AS total_orders,
                (SELECT COALESCE(SUM(total), 0) FROM orders) AS revenue,
                (SELECT COUNT(*) FROM products WHERE stock <= 12) AS low_stock
            """
        ).fetchone()
        categories = connection.execute(
            "SELECT DISTINCT category FROM products ORDER BY category"
        ).fetchall()
        recent_orders = connection.execute(
            """
            SELECT id, customer, location, items, total, payment_method, product_names, product_categories, status, created_at
            FROM orders
            ORDER BY created_at DESC, id DESC
            LIMIT 3
            """
        ).fetchall()
        return metrics, categories, recent_orders
    finally:
        connection.close()

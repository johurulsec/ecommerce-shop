from __future__ import annotations

import sqlite3
from threading import Lock

from .config import DB_PATH, DEFAULT_ADMIN

db_lock = Lock()


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database() -> None:
    with db_lock:
        connection = get_connection()
        try:
            connection.executescript(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE,
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL CHECK (role IN ('customer', 'admin'))
                );

                CREATE TABLE IF NOT EXISTS products (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    category TEXT NOT NULL,
                    unit TEXT NOT NULL,
                    price REAL NOT NULL,
                    old_price REAL NOT NULL,
                    stock INTEGER NOT NULL,
                    rating REAL NOT NULL,
                    badge TEXT NOT NULL,
                    image TEXT NOT NULL,
                    status TEXT NOT NULL CHECK (status IN ('active', 'draft', 'archived'))
                );

                CREATE TABLE IF NOT EXISTS orders (
                    id INTEGER PRIMARY KEY,
                    customer TEXT NOT NULL,
                    location TEXT NOT NULL,
                    items INTEGER NOT NULL,
                    total REAL NOT NULL,
                    payment_method TEXT NOT NULL CHECK (payment_method IN ('cod', 'online')),
                    status TEXT NOT NULL CHECK (
                        status IN ('processing', 'confirmed', 'out_for_delivery', 'delivered', 'cancelled')
                    ),
                    product_names TEXT,
                    product_categories TEXT,
                    created_at TEXT NOT NULL
                );
                """
            )

            user_count = connection.execute("SELECT COUNT(*) FROM users").fetchone()[0]
            if user_count == 0:
                connection.execute(
                    """
                    INSERT INTO users (name, email, password_hash, role)
                    VALUES (?, ?, ?, ?)
                    """,
                    (
                        DEFAULT_ADMIN["name"],
                        DEFAULT_ADMIN["email"],
                        DEFAULT_ADMIN["password_hash"],
                        DEFAULT_ADMIN["role"],
                    ),
                )
                connection.commit()

            # Migrations
            try:
                connection.execute("ALTER TABLE orders ADD COLUMN payment_method TEXT DEFAULT 'cod'")
                connection.commit()
            except sqlite3.OperationalError:
                pass

            try:
                connection.execute("ALTER TABLE orders ADD COLUMN product_names TEXT")
                connection.commit()
            except sqlite3.OperationalError:
                pass

            try:
                connection.execute("ALTER TABLE orders ADD COLUMN product_categories TEXT")
                connection.commit()
            except sqlite3.OperationalError:
                pass
        finally:
            connection.close()

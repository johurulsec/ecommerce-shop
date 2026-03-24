from __future__ import annotations

import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "freshcart.db"

ACCESS_TOKEN_EXPIRE_MINUTES = 60
ALGORITHM = "HS256"
SECRET_KEY = os.getenv("FRESHCART_SECRET_KEY", "freshcart-dev-secret-change-me")

DEFAULT_ADMIN = {
    "name": "FreshCart Admin",
    "email": "admin@freshcart.local",
    "password_hash": "r/oYXmFn5VorFqsRx7ZiXw==$/zrujh1dWGCSmycoqH7EPYrb0Go1ObEkka4LV8gF864=",
    "role": "admin",
}

from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field


class ProductIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    category: str = Field(min_length=2, max_length=60)
    unit: str = Field(min_length=1, max_length=30)
    price: float = Field(gt=0)
    old_price: float = Field(gt=0)
    stock: int = Field(ge=0)
    rating: float = Field(ge=0, le=5)
    badge: str = Field(min_length=2, max_length=30)
    image: str = Field(min_length=8, max_length=500)
    status: Literal["active", "draft", "archived"]


class Product(ProductIn):
    id: int


class OrderStatusUpdate(BaseModel):
    status: Literal["processing", "confirmed", "out_for_delivery", "delivered", "cancelled"]


class OrderCreate(BaseModel):
    customer: str = Field(min_length=2, max_length=120)
    location: str = Field(min_length=5, max_length=250)
    items: int = Field(gt=0)
    total: float = Field(gt=0)
    payment_method: Literal["cod", "online"] = "cod"
    product_names: str | None = None
    product_categories: str | None = None


class Order(OrderCreate):
    id: int
    status: str
    created_at: str


class UserSignup(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: str = Field(min_length=5, max_length=120)
    password: str = Field(min_length=8, max_length=128)


class UserPublic(BaseModel):
    id: int
    name: str
    email: str
    role: Literal["customer", "admin"]


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserPublic

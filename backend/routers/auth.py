from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm

from ..auth import authenticate_user, create_access_token, get_current_user, hash_password, normalize_email
from ..repository import create_user, get_user_by_email
from ..schemas import TokenResponse, UserPublic, UserSignup
from ..serializers import serialize_user_row

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/signup", response_model=TokenResponse, status_code=201)
def signup(payload: UserSignup) -> TokenResponse:
    email = normalize_email(payload.email)
    existing_user = get_user_by_email(email)
    if existing_user:
        raise HTTPException(status_code=409, detail="Email already registered")

    user = create_user(
        name=payload.name.strip(),
        email=email,
        password_hash=hash_password(payload.password),
    )
    return TokenResponse(access_token=create_access_token(user), user=serialize_user_row(user))


@router.post("/token", response_model=TokenResponse)
def login(form_data: OAuth2PasswordRequestForm = Depends()) -> TokenResponse:
    user = authenticate_user(form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return TokenResponse(access_token=create_access_token(user), user=serialize_user_row(user))


@router.get("/me", response_model=UserPublic)
def read_current_user(current_user=Depends(get_current_user)) -> UserPublic:
    return serialize_user_row(current_user)

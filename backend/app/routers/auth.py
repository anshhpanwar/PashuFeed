
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user
)
from app.schemas import UserRegister, UserLogin, TokenResponse


router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"]
)


# Profile/location update fields
class ProfileUpdate(BaseModel):
    state: Optional[str] = None
    district: Optional[str] = None
    town: Optional[str] = None
    pin_code: Optional[str] = None
    search_radius_km: Optional[int] = Field(
        default=None,
        ge=1,
        le=500
    )


# Register a new user
@router.post("/register", response_model=TokenResponse, status_code=201)
def register_user(
    data: UserRegister,
    db: Session = Depends(get_db)
):
    if data.account_mode not in ["buying", "selling", "both"]:
        raise HTTPException(
            status_code=400,
            detail="Account mode must be buying, selling, or both"
        )

    existing_phone = db.query(User).filter(
        User.phone == data.phone
    ).first()

    if existing_phone:
        raise HTTPException(
            status_code=409,
            detail="Phone number is already registered"
        )

    if data.email:
        existing_email = db.query(User).filter(
            User.email == data.email
        ).first()

        if existing_email:
            raise HTTPException(
                status_code=409,
                detail="Email is already registered"
            )

    user = User(
        name=data.name,
        phone=data.phone,
        email=data.email,
        password_hash=hash_password(data.password),
        account_mode=data.account_mode
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id)

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user
    }


# Login an existing user
@router.post("/login", response_model=TokenResponse)
def login_user(
    data: UserLogin,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.phone == data.phone
    ).first()

    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid phone number or password"
        )

    token = create_access_token(user.id)

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user
    }


# Get the currently logged-in user's profile
@router.get("/me")
def get_my_profile(
    current_user: User = Depends(get_current_user)
):
    return {
        "id": current_user.id,
        "name": current_user.name,
        "phone": current_user.phone,
        "email": current_user.email,
        "account_mode": current_user.account_mode,
        "state": current_user.state,
        "district": current_user.district,
        "town": current_user.town,
        "pin_code": current_user.pin_code,
        "search_radius_km": current_user.search_radius_km
    }


# Update the currently logged-in user's profile/location
@router.patch("/me")
def update_my_profile(
    data: ProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    updates = data.model_dump(exclude_unset=True)

    for field, value in updates.items():
        setattr(current_user, field, value)

    db.commit()
    db.refresh(current_user)

    return {
        "message": "Profile updated successfully",
        "id": current_user.id,
        "state": current_user.state,
        "district": current_user.district,
        "town": current_user.town,
        "pin_code": current_user.pin_code,
        "search_radius_km": current_user.search_radius_km
    }

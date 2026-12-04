
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import get_current_user
from app.models import User
from app.schemas.listings import (
    ListingCreate,
    ListingUpdate,
    ListingResponse,
)
from app.services import listings as listing_service


router = APIRouter(
    prefix="/api/listings",
    tags=["Marketplace Listings"]
)


@router.get("/", response_model=list[ListingResponse])
def browse_listings(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    return listing_service.get_listings(db, skip, limit)


@router.get("/{listing_id}", response_model=ListingResponse)
def view_listing(
    listing_id: int,
    db: Session = Depends(get_db),
):
    listing = listing_service.get_listing_by_id(db, listing_id)

    if not listing or not listing.is_active:
        raise HTTPException(status_code=404, detail="Listing not found")

    return listing


@router.post("/", response_model=ListingResponse, status_code=201)
def create_new_listing(
    listing_data: ListingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    listing = listing_service.create_listing(
        db,
        listing_data,
        current_user.id,
    )

    if not listing:
        raise HTTPException(status_code=404, detail="Ingredient not found")

    return listing


@router.put("/{listing_id}", response_model=ListingResponse)
def edit_listing(
    listing_id: int,
    listing_data: ListingUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    listing = listing_service.get_listing_by_id(db, listing_id)

    if not listing or not listing.is_active:
        raise HTTPException(status_code=404, detail="Listing not found")

    if listing.seller_id != current_user.id:
        raise HTTPException(status_code=403, detail="You cannot edit this listing")

    updated_listing = listing_service.update_listing(
        db, listing, listing_data
    )

    if not updated_listing:
        raise HTTPException(status_code=404, detail="Ingredient not found")

    return updated_listing


@router.delete("/{listing_id}", status_code=204)
def remove_listing(
    listing_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    listing = listing_service.get_listing_by_id(db, listing_id)

    if not listing or not listing.is_active:
        raise HTTPException(status_code=404, detail="Listing not found")

    if listing.seller_id != current_user.id:
        raise HTTPException(status_code=403, detail="You cannot delete this listing")

    listing_service.delete_listing(db, listing)

    return None

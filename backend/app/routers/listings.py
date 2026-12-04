
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import get_current_user
from app.models import User, Listing, FeedIngredient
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


# Add ingredient and seller names to listing responses.
# Uses batch queries to avoid querying once per listing.
def enrich_listings(db: Session, listings):
    if not listings:
        return []

    ingredient_ids = {listing.ingredient_id for listing in listings}
    seller_ids = {listing.seller_id for listing in listings}

    ingredients = (
        db.query(FeedIngredient.id, FeedIngredient.name)
        .filter(FeedIngredient.id.in_(ingredient_ids))
        .all()
    )

    sellers = (
        db.query(User.id, User.name)
        .filter(User.id.in_(seller_ids))
        .all()
    )

    ingredient_names = {item.id: item.name for item in ingredients}
    seller_names = {item.id: item.name for item in sellers}

    enriched = []

    for listing in listings:
        item = {
            column.name: getattr(listing, column.name)
            for column in Listing.__table__.columns
        }

        item["ingredient_name"] = ingredient_names.get(
            listing.ingredient_id, "Unknown ingredient"
        )
        item["seller_name"] = seller_names.get(
            listing.seller_id, "Unknown seller"
        )

        enriched.append(item)

    return enriched


# Browse listings with search, filters and pagination
@router.get("/", response_model=list[ListingResponse])
def browse_listings(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    q: str = Query(None),
    ingredient: str = Query(None),
    location: str = Query(None),
    min_price: float = Query(None, ge=0),
    max_price: float = Query(None, ge=0),
    db: Session = Depends(get_db),
):
    if (
        min_price is not None
        and max_price is not None
        and min_price > max_price
    ):
        raise HTTPException(
            status_code=400,
            detail="Minimum price cannot exceed maximum price"
        )

    listings = listing_service.get_listings(
        db=db,
        skip=skip,
        limit=limit,
        q=q,
        ingredient=ingredient,
        location=location,
        min_price=min_price,
        max_price=max_price,
    )

    return enrich_listings(db, listings)


# View a single listing
@router.get("/{listing_id}", response_model=ListingResponse)
def view_listing(
    listing_id: int,
    db: Session = Depends(get_db),
):
    listing = listing_service.get_listing_by_id(db, listing_id)

    if not listing or not listing.is_active:
        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    return enrich_listings(db, [listing])[0]


# Create a new listing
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
        raise HTTPException(
            status_code=404,
            detail="Ingredient not found"
        )

    return enrich_listings(db, [listing])[0]


# Update an existing listing
@router.put("/{listing_id}", response_model=ListingResponse)
def edit_listing(
    listing_id: int,
    listing_data: ListingUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    listing = listing_service.get_listing_by_id(db, listing_id)

    if not listing or not listing.is_active:
        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    if listing.seller_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot edit this listing"
        )

    updated_listing = listing_service.update_listing(
        db,
        listing,
        listing_data
    )

    if not updated_listing:
        raise HTTPException(
            status_code=404,
            detail="Ingredient not found"
        )

    return enrich_listings(db, [updated_listing])[0]


# Delete a listing (soft delete)
@router.delete("/{listing_id}", status_code=204)
def remove_listing(
    listing_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    listing = listing_service.get_listing_by_id(db, listing_id)

    if not listing or not listing.is_active:
        raise HTTPException(
            status_code=404,
            detail="Listing not found"
        )

    if listing.seller_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot delete this listing"
        )

    listing_service.delete_listing(db, listing)

    return None

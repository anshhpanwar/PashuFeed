
from sqlalchemy.orm import Session

from app.models import Listing, FeedIngredient
from app.schemas.listings import ListingCreate, ListingUpdate


def get_listings(db: Session, skip: int = 0, limit: int = 20):
    return (
        db.query(Listing)
        .filter(Listing.is_active == True)
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_listing_by_id(db: Session, listing_id: int):
    return db.query(Listing).filter(Listing.id == listing_id).first()


def create_listing(
    db: Session,
    listing_data: ListingCreate,
    seller_id: int
):
    ingredient = (
        db.query(FeedIngredient)
        .filter(FeedIngredient.id == listing_data.ingredient_id)
        .first()
    )

    if not ingredient:
        return None

    new_listing = Listing(
        **listing_data.model_dump(),
        seller_id=seller_id
    )

    db.add(new_listing)
    db.commit()
    db.refresh(new_listing)

    return new_listing


def update_listing(
    db: Session,
    listing: Listing,
    listing_data: ListingUpdate
):
    update_data = listing_data.model_dump(exclude_unset=True)

    if "ingredient_id" in update_data:
        ingredient = (
            db.query(FeedIngredient)
            .filter(FeedIngredient.id == update_data["ingredient_id"])
            .first()
        )

        if not ingredient:
            return None

    for field, value in update_data.items():
        setattr(listing, field, value)

    db.commit()
    db.refresh(listing)

    return listing


def delete_listing(db: Session, listing: Listing):
    listing.is_active = False
    db.commit()
    return True

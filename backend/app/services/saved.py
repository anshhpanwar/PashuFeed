from sqlalchemy.orm import Session

from app.models import SavedListing, Listing


def save_listing(db: Session, user_id: int, listing_id: int):
    # Check whether the listing exists and is active
    listing = (
        db.query(Listing)
        .filter(
            Listing.id == listing_id,
            Listing.is_active.is_(True)
        )
        .first()
    )

    if not listing:
        return None

    # Prevent duplicate saves
    existing = (
        db.query(SavedListing)
        .filter(
            SavedListing.user_id == user_id,
            SavedListing.listing_id == listing_id
        )
        .first()
    )

    if existing:
        return existing

    saved = SavedListing(
        user_id=user_id,
        listing_id=listing_id
    )

    db.add(saved)
    db.commit()
    db.refresh(saved)

    return saved


def get_saved_listings(db: Session, user_id: int):
    return (
        db.query(SavedListing)
        .filter(SavedListing.user_id == user_id)
        .all()
    )


def remove_saved_listing(db: Session, user_id: int, listing_id: int):
    saved = (
        db.query(SavedListing)
        .filter(
            SavedListing.user_id == user_id,
            SavedListing.listing_id == listing_id
        )
        .first()
    )

    if not saved:
        return False

    db.delete(saved)
    db.commit()

    return True
    
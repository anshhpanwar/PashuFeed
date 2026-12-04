from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import get_current_user
from app.models import User
from app.schemas.saved import (
    SavedListingCreate,
    SavedListingResponse,
)
from app.services import saved as saved_service


router = APIRouter(
    prefix="/api/saved",
    tags=["Saved Listings"]
)


@router.post("/", response_model=SavedListingResponse, status_code=201)
def save_new_listing(
    data: SavedListingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    saved = saved_service.save_listing(
        db,
        current_user.id,
        data.listing_id
    )

    if not saved:
        raise HTTPException(
            status_code=404,
            detail="Listing not found or inactive"
        )

    return saved


@router.get("/", response_model=list[SavedListingResponse])
def view_saved_listings(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return saved_service.get_saved_listings(db, current_user.id)


@router.delete("/{listing_id}", status_code=status.HTTP_204_NO_CONTENT)
def unsave_listing(
    listing_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    removed = saved_service.remove_saved_listing(
        db,
        current_user.id,
        listing_id
    )

    if not removed:
        raise HTTPException(
            status_code=404,
            detail="Saved listing not found"
        )

    return None
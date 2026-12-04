
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import get_current_user
from app.models import User
from app.schemas.enquiries import (
    EnquiryCreate,
    EnquiryStatusUpdate,
    EnquiryResponse,
)
from app.services import enquiries as enquiry_service


router = APIRouter(
    prefix="/api/enquiries",
    tags=["Marketplace Enquiries"]
)


# Buyer sends an enquiry
@router.post("/", response_model=EnquiryResponse, status_code=201)
def send_enquiry(
    data: EnquiryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    enquiry = enquiry_service.create_enquiry(
        db, data, current_user.id
    )

    if enquiry is None:
        raise HTTPException(
            status_code=404,
            detail="Listing not found or inactive"
        )

    if enquiry is False:
        raise HTTPException(
            status_code=400,
            detail="Cannot enquire about your own listing or request more than available quantity"
        )

    return enquiry


# Buyer views enquiries they sent
@router.get("/sent", response_model=list[EnquiryResponse])
def view_sent_enquiries(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return enquiry_service.get_sent_enquiries(
        db, current_user.id
    )


# Seller views enquiries they received
@router.get("/received", response_model=list[EnquiryResponse])
def view_received_enquiries(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return enquiry_service.get_received_enquiries(
        db, current_user.id
    )


# Seller accepts or rejects an enquiry
@router.patch("/{enquiry_id}/status", response_model=EnquiryResponse)
def change_enquiry_status(
    enquiry_id: int,
    data: EnquiryStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    enquiry = enquiry_service.get_enquiry_by_id(
        db, enquiry_id
    )

    if not enquiry:
        raise HTTPException(
            status_code=404,
            detail="Enquiry not found"
        )

    if enquiry.seller_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only the seller can update this enquiry"
        )

    updated = enquiry_service.update_enquiry_status(
        db, enquiry, data.status
    )

    return updated


from sqlalchemy.orm import Session

from app.models import Enquiry, Listing
from app.schemas.enquiries import EnquiryCreate


def create_enquiry(
    db: Session,
    enquiry_data: EnquiryCreate,
    buyer_id: int
):
    # Find the listing
    listing = (
        db.query(Listing)
        .filter(
            Listing.id == enquiry_data.listing_id,
            Listing.is_active.is_(True)
        )
        .first()
    )

    if not listing:
        return None

    # Prevent enquiring about your own listing
    if listing.seller_id == buyer_id:
        return False

    # Check requested quantity
    if enquiry_data.requested_quantity_kg > listing.quantity_kg:
        return False

    new_enquiry = Enquiry(
        buyer_id=buyer_id,
        seller_id=listing.seller_id,
        listing_id=enquiry_data.listing_id,
        requested_quantity_kg=enquiry_data.requested_quantity_kg,
        proposed_price_per_kg=enquiry_data.proposed_price_per_kg,
        message=enquiry_data.message
    )

    db.add(new_enquiry)
    db.commit()
    db.refresh(new_enquiry)

    return new_enquiry


def get_sent_enquiries(db: Session, buyer_id: int):
    return (
        db.query(Enquiry)
        .filter(Enquiry.buyer_id == buyer_id)
        .order_by(Enquiry.created_at.desc())
        .all()
    )


def get_received_enquiries(db: Session, seller_id: int):
    return (
        db.query(Enquiry)
        .filter(Enquiry.seller_id == seller_id)
        .order_by(Enquiry.created_at.desc())
        .all()
    )


def update_enquiry_status(
    db: Session,
    enquiry: Enquiry,
    new_status: str
):
    enquiry.status = new_status

    db.commit()
    db.refresh(enquiry)

    return enquiry


def get_enquiry_by_id(db: Session, enquiry_id: int):
    return (
        db.query(Enquiry)
        .filter(Enquiry.id == enquiry_id)
        .first()
    )


from decimal import Decimal
from sqlalchemy.orm import Session

from app.models import Order, Enquiry, Listing


def create_order(db: Session, enquiry_id: int, buyer_id: int):
    # Find the enquiry
    enquiry = (
        db.query(Enquiry)
        .filter(Enquiry.id == enquiry_id)
        .first()
    )

    if not enquiry:
        return None

    # Only the buyer who sent the enquiry can create the order
    if enquiry.buyer_id != buyer_id:
        return False

    # Only accepted enquiries can become orders
    if enquiry.status != "accepted":
        return False

    # Prevent duplicate orders
    existing = (
        db.query(Order)
        .filter(Order.enquiry_id == enquiry_id)
        .first()
    )

    if existing:
        return existing

    listing = (
        db.query(Listing)
        .filter(
            Listing.id == enquiry.listing_id,
            Listing.is_active.is_(True)
        )
        .first()
    )

    if not listing:
        return None

    if enquiry.requested_quantity_kg > listing.quantity_kg:
        return False

    # Use the negotiated price, or the listing price
    unit_price = (
        enquiry.proposed_price_per_kg
        if enquiry.proposed_price_per_kg is not None
        else listing.price_per_kg
    )

    total_amount = (
        enquiry.requested_quantity_kg * unit_price
    ).quantize(Decimal("0.01"))

    new_order = Order(
        enquiry_id=enquiry.id,
        buyer_id=enquiry.buyer_id,
        seller_id=enquiry.seller_id,
        listing_id=enquiry.listing_id,
        quantity_kg=enquiry.requested_quantity_kg,
        unit_price=unit_price,
        total_amount=total_amount,
        status="pending"
    )

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    return new_order


def get_order_by_id(db: Session, order_id: int):
    return (
        db.query(Order)
        .filter(Order.id == order_id)
        .first()
    )


def get_buyer_orders(db: Session, buyer_id: int):
    return (
        db.query(Order)
        .filter(Order.buyer_id == buyer_id)
        .order_by(Order.created_at.desc())
        .all()
    )


def get_seller_orders(db: Session, seller_id: int):
    return (
        db.query(Order)
        .filter(Order.seller_id == seller_id)
        .order_by(Order.created_at.desc())
        .all()
    )


def update_order_status(
    db: Session,
    order: Order,
    new_status: str
):
    order.status = new_status

    db.commit()
    db.refresh(order)

    return order


from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.auth import get_current_user
from app.models import User
from app.schemas.orders import (
    OrderCreate,
    OrderStatusUpdate,
    OrderResponse,
)
from app.services import orders as order_service


router = APIRouter(
    prefix="/api/orders",
    tags=["Marketplace Orders"]
)


# Buyer creates an order from an accepted enquiry
@router.post("/", response_model=OrderResponse, status_code=201)
def place_order(
    data: OrderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    order = order_service.create_order(
        db,
        data.enquiry_id,
        current_user.id
    )

    if order is None:
        raise HTTPException(
            status_code=404,
            detail="Enquiry or active listing not found"
        )

    if order is False:
        raise HTTPException(
            status_code=400,
            detail="You cannot place this order. Check enquiry ownership, acceptance status and available quantity."
        )

    return order


# Buyer views their orders
@router.get("/buyer", response_model=list[OrderResponse])
def view_buyer_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return order_service.get_buyer_orders(
        db, current_user.id
    )


# Seller views orders received
@router.get("/seller", response_model=list[OrderResponse])
def view_seller_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return order_service.get_seller_orders(
        db, current_user.id
    )


# Seller updates order status
@router.patch("/{order_id}/status", response_model=OrderResponse)
def change_order_status(
    order_id: int,
    data: OrderStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    order = order_service.get_order_by_id(db, order_id)

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    if order.seller_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Only the seller can update this order"
        )

    # Validate status transitions
    allowed_transitions = {
        "pending": ["confirmed", "cancelled"],
        "confirmed": ["completed", "cancelled"],
    }

    if data.status not in allowed_transitions.get(order.status, []):
        raise HTTPException(
            status_code=400,
            detail="Invalid order status transition"
        )

    return order_service.update_order_status(
        db, order, data.status
    )


from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class OrderCreate(BaseModel):
    enquiry_id: int = Field(gt=0)


class OrderStatusUpdate(BaseModel):
    status: str = Field(
        pattern="^(confirmed|completed|cancelled)$"
    )


class OrderResponse(BaseModel):
    id: int
    enquiry_id: int | None
    buyer_id: int
    seller_id: int
    listing_id: int
    quantity_kg: Decimal
    unit_price: Decimal
    total_amount: Decimal
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

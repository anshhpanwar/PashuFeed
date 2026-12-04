
from datetime import datetime
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class EnquiryCreate(BaseModel):
    listing_id: int = Field(gt=0)
    requested_quantity_kg: Decimal = Field(
        gt=0, max_digits=10, decimal_places=3
    )
    proposed_price_per_kg: Optional[Decimal] = Field(
        default=None, gt=0, max_digits=10, decimal_places=2
    )
    message: Optional[str] = None


class EnquiryStatusUpdate(BaseModel):
    status: str = Field(pattern="^(accepted|rejected)$")


class EnquiryResponse(BaseModel):
    id: int
    buyer_id: int
    seller_id: int
    listing_id: int
    requested_quantity_kg: Decimal
    proposed_price_per_kg: Optional[Decimal]
    message: Optional[str]
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

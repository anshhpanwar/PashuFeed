
from datetime import datetime
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


# Data required when a seller creates a listing
class ListingCreate(BaseModel):
    ingredient_id: int = Field(gt=0)
    quantity_kg: Decimal = Field(gt=0, max_digits=10, decimal_places=3)
    price_per_kg: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    minimum_order_kg: Optional[Decimal] = Field(
        default=None, gt=0, max_digits=10, decimal_places=3
    )
    availability: str = Field(min_length=1, max_length=50)
    description: Optional[str] = None
    pickup_area: str = Field(min_length=1, max_length=200)
    image_url: Optional[str] = Field(default=None, max_length=500)


# Data allowed when updating a listing
class ListingUpdate(BaseModel):
    ingredient_id: Optional[int] = Field(default=None, gt=0)
    quantity_kg: Optional[Decimal] = Field(
        default=None, gt=0, max_digits=10, decimal_places=3
    )
    price_per_kg: Optional[Decimal] = Field(
        default=None, gt=0, max_digits=10, decimal_places=2
    )
    minimum_order_kg: Optional[Decimal] = Field(
        default=None, gt=0, max_digits=10, decimal_places=3
    )
    availability: Optional[str] = Field(default=None, min_length=1, max_length=50)
    description: Optional[str] = None
    pickup_area: Optional[str] = Field(default=None, min_length=1, max_length=200)
    image_url: Optional[str] = Field(default=None, max_length=500)
    is_active: Optional[bool] = None


# Data returned to the frontend
class ListingResponse(BaseModel):
    id: int
    seller_id: int
    ingredient_id: int

    # Additional display fields for the frontend
    ingredient_name: str
    seller_name: str

    quantity_kg: Decimal
    price_per_kg: Decimal
    minimum_order_kg: Optional[Decimal]
    availability: str
    description: Optional[str]
    pickup_area: str
    image_url: Optional[str]
    is_active: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

from datetime import datetime

from pydantic import BaseModel, ConfigDict


class SavedListingCreate(BaseModel):
    listing_id: int


class SavedListingResponse(BaseModel):
    id: int
    user_id: int
    listing_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
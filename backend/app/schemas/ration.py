from pydantic import BaseModel, Field
from typing import Optional, Any


class RationCreate(BaseModel):
    title: str = Field(..., max_length=100)
    animalRecordId: str
    responses: dict[str, Any]
    ingredientIds: list[str]
    quantities: dict[str, float]


class RationResponse(RationCreate):
    id: str
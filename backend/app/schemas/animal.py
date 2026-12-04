from pydantic import BaseModel, Field, ConfigDict
from typing import Optional


class AnimalCreate(BaseModel):
    name: str = Field(..., max_length=60)
    tagId: str = Field(..., max_length=30)
    species: str
    breed: Optional[str] = None
    age: Optional[str] = None
    bodyWeightKg: Optional[float] = None
    milkYieldLPerDay: Optional[float] = None
    lactationStage: Optional[str] = None
    notes: Optional[str] = None


class AnimalResponse(AnimalCreate):
    recordId: str

    model_config = ConfigDict(from_attributes=True)


from pydantic import BaseModel, Field, ConfigDict
from typing import Optional


class IngredientCreate(BaseModel):
    name: str = Field(..., max_length=100)
    pricePerKg: float = Field(..., ge=0)
    availableQuantityKg: float = Field(..., ge=0)
    location: Optional[str] = None
    seller: Optional[str] = None
    reportAvailable: bool = False

    # Nutritional values per kg
    crudeProteinPct: Optional[float] = Field(default=None, ge=0, le=100)
    crudeFibrePct: Optional[float] = Field(default=None, ge=0, le=100)
    fatPct: Optional[float] = Field(default=None, ge=0, le=100)
    energyKcalPerKg: Optional[float] = Field(default=None, ge=0)


class IngredientResponse(IngredientCreate):
    id: str

    model_config = ConfigDict(from_attributes=True)

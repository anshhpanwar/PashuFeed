from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class SensorCreate(BaseModel):
    animalRecordId: str
    sensorType: str = Field(..., max_length=50)
    value: float
    unit: str = Field(..., max_length=20)
    source: str = "simulated"


class SensorResponse(SensorCreate):
    id: str
    timestamp: Optional[datetime] = None
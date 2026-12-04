from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import uuid4

from app.database import get_db
from app.sensor_model import SensorReading
from app.animal_model import Animal
from app.schemas.sensor import SensorCreate, SensorResponse

router = APIRouter(prefix="/sensors", tags=["Sensors"])


@router.get("/", response_model=list[SensorResponse])
def get_readings(db: Session = Depends(get_db)):
    return db.query(SensorReading).all()


@router.post("/", response_model=SensorResponse)
def create_reading(data: SensorCreate, db: Session = Depends(get_db)):
    animal = db.query(Animal).filter(
        Animal.recordId == data.animalRecordId
    ).first()

    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")

    reading = SensorReading(
        id=str(uuid4()),
        **data.model_dump()
    )

    db.add(reading)
    db.commit()
    db.refresh(reading)

    return reading


@router.get("/{reading_id}", response_model=SensorResponse)
def get_reading(reading_id: str, db: Session = Depends(get_db)):
    reading = db.query(SensorReading).filter(
        SensorReading.id == reading_id
    ).first()

    if not reading:
        raise HTTPException(status_code=404, detail="Sensor reading not found")

    return reading


@router.delete("/{reading_id}")
def delete_reading(reading_id: str, db: Session = Depends(get_db)):
    reading = db.query(SensorReading).filter(
        SensorReading.id == reading_id
    ).first()

    if not reading:
        raise HTTPException(status_code=404, detail="Sensor reading not found")

    db.delete(reading)
    db.commit()

    return {"message": "Sensor reading deleted successfully"}
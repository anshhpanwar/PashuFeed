from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import uuid4

from app.database import get_db
from app.ration_model import Ration
from app.animal_model import Animal
from app.schemas.ration import RationCreate, RationResponse

router = APIRouter(prefix="/rations", tags=["Rations"])


@router.get("/", response_model=list[RationResponse])
def get_rations(db: Session = Depends(get_db)):
    return db.query(Ration).all()


@router.post("/", response_model=RationResponse)
def create_ration(data: RationCreate, db: Session = Depends(get_db)):
    animal = db.query(Animal).filter(
        Animal.recordId == data.animalRecordId
    ).first()

    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")

    ration = Ration(id=str(uuid4()), **data.model_dump())

    db.add(ration)
    db.commit()
    db.refresh(ration)

    return ration


@router.get("/{ration_id}", response_model=RationResponse)
def get_ration(ration_id: str, db: Session = Depends(get_db)):
    ration = db.query(Ration).filter(Ration.id == ration_id).first()

    if not ration:
        raise HTTPException(status_code=404, detail="Ration not found")

    return ration


@router.delete("/{ration_id}")
def delete_ration(ration_id: str, db: Session = Depends(get_db)):
    ration = db.query(Ration).filter(Ration.id == ration_id).first()

    if not ration:
        raise HTTPException(status_code=404, detail="Ration not found")

    db.delete(ration)
    db.commit()

    return {"message": "Ration draft deleted successfully"}
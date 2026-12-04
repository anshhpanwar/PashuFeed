
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import uuid4

from app.database import get_db
from app.animal_model import Animal
from app.schemas.animal import AnimalCreate, AnimalResponse

router = APIRouter(prefix="/animals", tags=["Animals"])


# 1. Get all animals
@router.get("/", response_model=list[AnimalResponse])
def get_animals(db: Session = Depends(get_db)):
    return db.query(Animal).all()


# 2. Add a new animal
@router.post("/", response_model=AnimalResponse)
def create_animal(data: AnimalCreate, db: Session = Depends(get_db)):
    existing = db.query(Animal).filter(
        Animal.tagId == data.tagId
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Tag ID already exists")

    animal = Animal(
        recordId=str(uuid4()),
        **data.model_dump()
    )

    db.add(animal)
    db.commit()
    db.refresh(animal)

    return animal


# 3. Get one animal
@router.get("/{record_id}", response_model=AnimalResponse)
def get_animal(record_id: str, db: Session = Depends(get_db)):
    animal = db.query(Animal).filter(
        Animal.recordId == record_id
    ).first()

    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")

    return animal


# 4. Update an animal
@router.put("/{record_id}", response_model=AnimalResponse)
def update_animal(
    record_id: str,
    data: AnimalCreate,
    db: Session = Depends(get_db)
):
    animal = db.query(Animal).filter(
        Animal.recordId == record_id
    ).first()

    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")

    for key, value in data.model_dump().items():
        setattr(animal, key, value)

    db.commit()
    db.refresh(animal)

    return animal


# 5. Delete an animal
@router.delete("/{record_id}")
def delete_animal(record_id: str, db: Session = Depends(get_db)):
    animal = db.query(Animal).filter(
        Animal.recordId == record_id
    ).first()

    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")

    db.delete(animal)
    db.commit()

    return {"message": "Animal deleted successfully"}

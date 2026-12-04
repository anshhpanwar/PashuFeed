from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Animal

router = APIRouter(prefix="/api/animals", tags=["Animals"])


def animal_response(animal):
    return {
        "recordId": animal.id,
        "name": animal.name,
        "tagId": animal.tag_id,
        "species": animal.species,
        "breed": animal.breed,
        "age": animal.age_text,
        "bodyWeightKg": float(animal.body_weight_kg) if animal.body_weight_kg is not None else None,
        "milkYieldLPerDay": float(animal.milk_yield_l_per_day) if animal.milk_yield_l_per_day is not None else None,
        "lactationStage": animal.lactation_stage,
        "notes": animal.notes,
    }


@router.get("/")
def get_animals(db: Session = Depends(get_db)):
    animals = db.query(Animal).order_by(Animal.id).all()
    return [animal_response(animal) for animal in animals]


@router.post("/")
def create_animal(data: dict, db: Session = Depends(get_db)):
    required = ["name", "tagId", "species"]

    for field in required:
        if not data.get(field):
            raise HTTPException(status_code=400, detail=f"{field} is required")

    animal = Animal(
        owner_id=1,
        name=data["name"],
        tag_id=data["tagId"],
        species=data["species"],
        breed=data.get("breed"),
        age_text=data.get("age"),
        body_weight_kg=data.get("bodyWeightKg"),
        milk_yield_l_per_day=data.get("milkYieldLPerDay"),
        lactation_stage=data.get("lactationStage"),
        notes=data.get("notes"),
    )

    db.add(animal)
    db.commit()
    db.refresh(animal)

    return animal_response(animal)


@router.put("/{record_id}")
def update_animal(record_id: int, data: dict, db: Session = Depends(get_db)):
    animal = db.query(Animal).filter(Animal.id == record_id).first()

    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")

    fields = {
        "name": "name",
        "tagId": "tag_id",
        "species": "species",
        "breed": "breed",
        "age": "age_text",
        "bodyWeightKg": "body_weight_kg",
        "milkYieldLPerDay": "milk_yield_l_per_day",
        "lactationStage": "lactation_stage",
        "notes": "notes",
    }

    for key, column in fields.items():
        if key in data:
            setattr(animal, column, data[key])

    db.commit()
    db.refresh(animal)

    return animal_response(animal)

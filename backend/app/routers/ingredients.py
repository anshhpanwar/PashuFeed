from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import uuid4

from app.database import get_db
from app.ingredient_model import Ingredient
from app.schemas.ingredient import IngredientCreate, IngredientResponse

router = APIRouter(prefix="/ingredients", tags=["Ingredients"])


# Get all ingredients
@router.get("/", response_model=list[IngredientResponse])
def get_ingredients(db: Session = Depends(get_db)):
    return db.query(Ingredient).all()


# Add an ingredient
@router.post("/", response_model=IngredientResponse)
def create_ingredient(data: IngredientCreate, db: Session = Depends(get_db)):
    ingredient = Ingredient(
        id=str(uuid4()),
        **data.model_dump()
    )

    db.add(ingredient)
    db.commit()
    db.refresh(ingredient)

    return ingredient


# Get one ingredient
@router.get("/{ingredient_id}", response_model=IngredientResponse)
def get_ingredient(ingredient_id: str, db: Session = Depends(get_db)):
    ingredient = db.query(Ingredient).filter(
        Ingredient.id == ingredient_id
    ).first()

    if not ingredient:
        raise HTTPException(status_code=404, detail="Ingredient not found")

    return ingredient


# Update an ingredient
@router.put("/{ingredient_id}", response_model=IngredientResponse)
def update_ingredient(
    ingredient_id: str,
    data: IngredientCreate,
    db: Session = Depends(get_db)
):
    ingredient = db.query(Ingredient).filter(
        Ingredient.id == ingredient_id
    ).first()

    if not ingredient:
        raise HTTPException(status_code=404, detail="Ingredient not found")

    for key, value in data.model_dump().items():
        setattr(ingredient, key, value)

    db.commit()
    db.refresh(ingredient)

    return ingredient


# Delete an ingredient
@router.delete("/{ingredient_id}")
def delete_ingredient(ingredient_id: str, db: Session = Depends(get_db)):
    ingredient = db.query(Ingredient).filter(
        Ingredient.id == ingredient_id
    ).first()

    if not ingredient:
        raise HTTPException(status_code=404, detail="Ingredient not found")

    db.delete(ingredient)
    db.commit()

    return {"message": "Ingredient deleted successfully"}
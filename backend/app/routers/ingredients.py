
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import FeedIngredient

router = APIRouter(
    prefix="/api/ingredients",
    tags=["Ingredients"]
)


@router.get("/")
def get_ingredients(db: Session = Depends(get_db)):
    ingredients = db.query(FeedIngredient).order_by(
        FeedIngredient.id
    ).all()

    return [
        {
            "id": item.id,
            "slug": item.slug,
            "name": item.name
        }
        for item in ingredients
    ]

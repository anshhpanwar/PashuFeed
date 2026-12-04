
from app.database import SessionLocal
from app.models import FeedIngredient

ingredients = [
    {"slug": "bajra", "name": "Bajra"},
    {"slug": "moth-bean", "name": "Moth Bean"},
    {"slug": "wheat-straw", "name": "Wheat Straw"},
]

db = SessionLocal()

try:
    for item in ingredients:
        existing = (
            db.query(FeedIngredient)
            .filter(FeedIngredient.slug == item["slug"])
            .first()
        )

        if not existing:
            db.add(FeedIngredient(**item))

    db.commit()
    print("Feed ingredients seeded successfully.")

finally:
    db.close()

from app.database import Base, engine
from app.animal_model import Animal
from app.ingredient_model import Ingredient
from app.ration_model import Ration
from app.sensor_model import SensorReading

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")
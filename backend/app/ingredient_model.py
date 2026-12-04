

from sqlalchemy import Column, String, Float, Boolean
from app.database import Base


class Ingredient(Base):
    __tablename__ = "ingredients"

    id = Column(String, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    pricePerKg = Column(Float, nullable=False)
    availableQuantityKg = Column(Float, nullable=False)
    location = Column(String(150), nullable=True)
    seller = Column(String(100), nullable=True)
    reportAvailable = Column(Boolean, default=False)

    # Nutritional information per kg
    crudeProteinPct = Column(Float, nullable=True)
    crudeFibrePct = Column(Float, nullable=True)
    fatPct = Column(Float, nullable=True)
    energyKcalPerKg = Column(Float, nullable=True)

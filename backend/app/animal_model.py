
from sqlalchemy import Column, String, Float, Text
from app.database import Base


class Animal(Base):
    __tablename__ = "animals"

    recordId = Column(String, primary_key=True, index=True)
    name = Column(String(60), nullable=False)
    tagId = Column(String(30), nullable=False, index=True)
    species = Column(String(20), nullable=False)
    breed = Column(String(60), nullable=True)
    age = Column(String(30), nullable=True)
    bodyWeightKg = Column(Float, nullable=True)
    milkYieldLPerDay = Column(Float, nullable=True)
    lactationStage = Column(String(30), nullable=True)
    notes = Column(Text, nullable=True)

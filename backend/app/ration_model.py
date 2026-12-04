from sqlalchemy import Column, String, JSON, ForeignKey
from app.database import Base


class Ration(Base):
    __tablename__ = "rations"

    id = Column(String, primary_key=True, index=True)
    title = Column(String(100), nullable=False)

    animalRecordId = Column(
        String,
        ForeignKey("animals.recordId"),
        nullable=False
    )

    responses = Column(JSON, nullable=False)
    ingredientIds = Column(JSON, nullable=False)
    quantities = Column(JSON, nullable=False)
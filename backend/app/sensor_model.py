from sqlalchemy import Column, String, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.database import Base


class SensorReading(Base):
    __tablename__ = "sensor_readings"

    id = Column(String, primary_key=True, index=True)
    animalRecordId = Column(
        String,
        ForeignKey("animals.recordId"),
        nullable=False
    )
    sensorType = Column(String(50), nullable=False)
    value = Column(Float, nullable=False)
    unit = Column(String(20), nullable=False)
    timestamp = Column(DateTime, server_default=func.now())
    source = Column(String(30), default="simulated")
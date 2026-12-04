from fastapi import FastAPI

from app.database import Base, engine
from app import models

app = FastAPI(
    title="PashuFeed API",
    description="Backend API for the PashuFeed livestock and feed management platform",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {
        "message": "Welcome to PashuFeed API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
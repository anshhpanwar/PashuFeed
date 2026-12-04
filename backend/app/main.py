from fastapi import FastAPI

from app.database import Base, engine
from app import models

from app.routers.ingredients import router as ingredients_router
from app.routers.auth import router as auth_router

from fastapi.middleware.cors import CORSMiddleware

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

app.include_router(ingredients_router)

app.include_router(auth_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
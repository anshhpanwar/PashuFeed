
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app import models

from app.routers.ingredients import router as ingredients_router
from app.routers.animals import router as animals_router
from app.routers.auth import router as auth_router
from app.routers.listings import router as listings_router
from app.routers.saved import router as saved_router
from app.routers.enquiries import router as enquiries_router
from app.routers.orders import router as orders_router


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
app.include_router(animals_router)
app.include_router(auth_router)
app.include_router(listings_router)
app.include_router(saved_router)
app.include_router(enquiries_router)
app.include_router(orders_router)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


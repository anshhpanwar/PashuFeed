from fastapi import FastAPI

from app.routers.animals import router as animals_router
from app.routers.ingredients import router as ingredients_router
from app.routers.rations import router as rations_router
from app.routers.sensors import router as sensors_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="PashuFeed API",
    description="Backend API for livestock and feed management",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(animals_router)
app.include_router(ingredients_router)
app.include_router(rations_router)
app.include_router(sensors_router)


@app.get("/")
def home():
    return {"message": "Welcome to PashuFeed API", "status": "running"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


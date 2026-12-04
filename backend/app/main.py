
from fastapi import FastAPI

app = FastAPI(
    title="PashuFeed API",
    description="Backend API for the PashuFeed livestock and feed management platform",
    version="1.0.0"
)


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

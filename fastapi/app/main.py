import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import matchmaking
import uvicorn

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Weave AI Microservice",
    description="Handles Vertex AI Embeddings and Gemini Icebreakers",
    version="1.0.0"
)

# CORS configuration allowing Spring Boot and internal network
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://server:8080", "*"], # Restrict "*" in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(matchmaking.router)

@app.get("/health")
async def health_check():
    """Basic health check endpoint."""
    return {"status": "ok", "service": "weave-ai-microservice"}

if __name__ == "__main__":
    # For local testing without docker
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)

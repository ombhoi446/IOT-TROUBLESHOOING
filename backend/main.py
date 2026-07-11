from fastapi import FastAPI, HTTPException, Depends, status, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from contextlib import asynccontextmanager
import uvicorn
import logging

from api.routers import auth, chat, devices, knowledge, admin
from database.connection import connect_db, disconnect_db
from config.settings import settings

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager."""
    logger.info("🚀 Starting IoT Assist AI Backend...")
    await connect_db()
    logger.info("✅ MongoDB connected")
    yield
    await disconnect_db()
    logger.info("👋 Application shutdown complete")


app = FastAPI(
    title="IoT Assist AI API",
    description="AI-powered IoT troubleshooting backend using IBM Granite & RAG",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(chat.router, prefix="", tags=["Chat"])
app.include_router(devices.router, prefix="", tags=["Devices"])
app.include_router(knowledge.router, prefix="", tags=["Knowledge Base"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])


@app.get("/", tags=["Health"])
async def root():
    return {
        "service": "IoT Assist AI API",
        "version": "1.0.0",
        "status": "operational",
        "ai_model": "IBM Granite 13B",
        "features": ["RAG", "FAISS", "Langflow", "Orchestrate"],
    }


@app.get("/health", tags=["Health"])
async def health():
    return {"status": "healthy", "database": "connected", "ai": "ready"}


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info",
    )

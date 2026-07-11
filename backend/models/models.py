"""
Database Models — MongoDB document schemas using Pydantic.

Collections:
- users: User accounts with JWT auth
- chats: Chat messages per session
- documents: Knowledge base files
- embeddings: FAISS chunk metadata
- analytics: Usage data
- logs: Application event logs
"""

from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
from bson import ObjectId


class PyObjectId(str):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return str(v)


# ── User Model ────────────────────────────────────────────────────────────────

class UserDocument(BaseModel):
    """MongoDB User document."""
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    username: str
    email: str
    password_hash: str
    role: str = "user"
    is_active: bool = True
    total_chats: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    last_login: Optional[datetime] = None
    preferences: Dict[str, Any] = {}

    class Config:
        populate_by_name = True


# ── Chat Models ───────────────────────────────────────────────────────────────

class ChatDocument(BaseModel):
    """MongoDB Chat message document."""
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    session_id: str
    user_id: str
    user_message: str
    ai_response: str
    sources: List[str] = []
    confidence: float = 0.0
    device_detected: Optional[str] = None
    issue_category: Optional[str] = None
    processing_time_ms: int = 0
    feedback: Optional[str] = None  # "helpful" | "not_helpful"
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True


# ── Document / KB Models ──────────────────────────────────────────────────────

class DocumentRecord(BaseModel):
    """MongoDB document metadata."""
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    filename: str
    document_type: str = "manual"
    device_category: Optional[str] = None
    tags: List[str] = []
    file_size: int = 0
    chunk_count: int = 0
    status: str = "processing"  # processing | ready | failed
    error: Optional[str] = None
    uploaded_by: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True


class EmbeddingRecord(BaseModel):
    """FAISS chunk metadata stored in MongoDB."""
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    document_id: str
    filename: str
    chunk_index: int
    chunk_text: str
    faiss_index: int  # position in FAISS index
    page_number: Optional[int] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True


# ── Analytics Models ──────────────────────────────────────────────────────────

class AnalyticsEvent(BaseModel):
    """Analytics event document."""
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    event_type: str  # "chat", "search", "login", "diagnosis"
    user_id: Optional[str] = None
    device_category: Optional[str] = None
    issue_category: Optional[str] = None
    resolution: Optional[str] = None  # "resolved" | "unresolved"
    response_time_ms: Optional[int] = None
    confidence_score: Optional[float] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True


# ── Log Models ────────────────────────────────────────────────────────────────

class LogEntry(BaseModel):
    """Application log document."""
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    level: str  # "DEBUG" | "INFO" | "WARNING" | "ERROR" | "CRITICAL"
    message: str
    module: str
    extra: Dict[str, Any] = {}
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True

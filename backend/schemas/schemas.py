from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum


class UserRole(str, Enum):
    admin = "admin"
    user = "user"


# ── Auth Schemas ────────────────────────────────────────────────────────────

class UserRegister(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=8)
    role: UserRole = UserRole.user


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    username: str
    email: str
    role: UserRole
    created_at: datetime
    is_active: bool = True


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse


class RefreshTokenRequest(BaseModel):
    refresh_token: str


# ── Chat Schemas ─────────────────────────────────────────────────────────────

class MessageRole(str, Enum):
    user = "user"
    assistant = "assistant"
    system = "system"


class ChatMessage(BaseModel):
    role: MessageRole
    content: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    sources: Optional[List[str]] = None
    confidence: Optional[float] = None


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)
    session_id: Optional[str] = None
    device_hint: Optional[str] = None
    stream: bool = False


class ChatResponse(BaseModel):
    session_id: str
    message_id: str
    response: str
    sources: List[str] = []
    confidence: float = 0.0
    device_detected: Optional[str] = None
    issue_category: Optional[str] = None
    processing_time_ms: int = 0


class ChatSession(BaseModel):
    id: str
    title: str
    message_count: int
    created_at: datetime
    updated_at: datetime


# ── Device Schemas ────────────────────────────────────────────────────────────

class DeviceCategory(str, Enum):
    microcontroller = "microcontroller"
    sbc = "single_board_computer"
    smart_home = "smart_home"
    industrial = "industrial"
    sensor = "sensor"
    gateway = "gateway"
    wearable = "wearable"


class Device(BaseModel):
    id: str
    name: str
    manufacturer: str
    model: str
    category: DeviceCategory
    protocols: List[str]
    firmware_versions: List[str] = []
    known_issues: List[str] = []
    documentation_url: Optional[str] = None


class DiagnoseRequest(BaseModel):
    device_id: Optional[str] = None
    device_name: Optional[str] = None
    issue_description: str = Field(..., min_length=10)
    error_code: Optional[str] = None
    firmware_version: Optional[str] = None


class DiagnoseResponse(BaseModel):
    diagnosis: str
    root_cause: str
    solution_steps: List[str]
    confidence: float
    sources: List[str] = []
    related_issues: List[str] = []


class FirmwareCheckRequest(BaseModel):
    device_id: str
    current_version: str


class FirmwareCheckResponse(BaseModel):
    device_id: str
    current_version: str
    latest_version: str
    update_available: bool
    changelog: Optional[str] = None
    update_instructions: Optional[str] = None
    critical_update: bool = False


# ── Knowledge Base Schemas ────────────────────────────────────────────────────

class DocumentMetadata(BaseModel):
    filename: str
    document_type: str = "manual"
    device_category: Optional[str] = None
    tags: List[str] = []


class SearchRequest(BaseModel):
    query: str = Field(..., min_length=3)
    top_k: int = Field(default=5, ge=1, le=20)
    device_filter: Optional[str] = None


class SearchResult(BaseModel):
    document_id: str
    filename: str
    chunk_text: str
    similarity_score: float
    page_number: Optional[int] = None


class SearchResponse(BaseModel):
    query: str
    results: List[SearchResult]
    total_results: int


# ── Admin / Analytics Schemas ─────────────────────────────────────────────────

class DashboardStats(BaseModel):
    total_users: int
    active_users_today: int
    total_chats: int
    total_messages: int
    resolved_issues: int
    open_issues: int
    knowledge_articles: int
    avg_confidence_score: float
    avg_response_time_ms: float


class AnalyticsResponse(BaseModel):
    daily_users: List[dict]
    daily_chats: List[dict]
    top_devices: List[dict]
    top_issues: List[dict]
    accuracy_trend: List[dict]

from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from datetime import datetime
from bson import ObjectId
from typing import Optional
from schemas.schemas import ChatRequest, ChatResponse, ChatSession
from authentication.auth_handler import get_current_user
from database.connection import get_db
from services.ai_service import AIService
import logging
import time

logger = logging.getLogger(__name__)
router = APIRouter()
ai_service = AIService()


@router.post("/chat", response_model=ChatResponse)
async def chat(
    request: ChatRequest,
    background_tasks: BackgroundTasks,
    current_user: Optional[dict] = None,
    db=Depends(get_db),
):
    """
    Main chat endpoint — sends user message through RAG pipeline to IBM Granite.
    
    Flow:
    1. Identify device and problem from message
    2. Retrieve relevant docs from FAISS vector DB
    3. Build context-aware prompt
    4. Send to IBM Granite LLM via Langflow
    5. Return formatted response with sources
    """
    start_time = time.time()

    # Create or retrieve session
    session_id = request.session_id or str(ObjectId())

    try:
        # Run through AI pipeline
        result = await ai_service.process_chat(
            message=request.message,
            session_id=session_id,
            device_hint=request.device_hint,
        )

        processing_time_ms = int((time.time() - start_time) * 1000)

        # Save to database
        message_doc = {
            "_id": str(ObjectId()),
            "session_id": session_id,
            "user_id": current_user["_id"] if current_user else "anonymous",
            "user_message": request.message,
            "ai_response": result["response"],
            "sources": result.get("sources", []),
            "confidence": result.get("confidence", 0.0),
            "device_detected": result.get("device_detected"),
            "issue_category": result.get("issue_category"),
            "processing_time_ms": processing_time_ms,
            "created_at": datetime.utcnow(),
        }

        background_tasks.add_task(db.chats.insert_one, message_doc)

        return ChatResponse(
            session_id=session_id,
            message_id=message_doc["_id"],
            response=result["response"],
            sources=result.get("sources", []),
            confidence=result.get("confidence", 0.94),
            device_detected=result.get("device_detected"),
            issue_category=result.get("issue_category"),
            processing_time_ms=processing_time_ms,
        )

    except Exception as e:
        logger.error(f"Chat processing error: {e}")
        raise HTTPException(status_code=500, detail=f"AI processing error: {str(e)}")


@router.get("/chat/history/{session_id}")
async def get_chat_history(session_id: str, db=Depends(get_db)):
    """Get all messages for a chat session."""
    messages = await db.chats.find({"session_id": session_id}).sort("created_at", 1).to_list(100)
    return [
        {
            "id": m["_id"],
            "user_message": m["user_message"],
            "ai_response": m["ai_response"],
            "sources": m.get("sources", []),
            "confidence": m.get("confidence", 0),
            "timestamp": m["created_at"].isoformat(),
        }
        for m in messages
    ]


@router.get("/chat/sessions")
async def get_sessions(current_user=Depends(get_current_user), db=Depends(get_db)):
    """Get all chat sessions for the current user."""
    pipeline = [
        {"$match": {"user_id": current_user["_id"]}},
        {"$sort": {"created_at": -1}},
        {"$group": {
            "_id": "$session_id",
            "first_message": {"$first": "$user_message"},
            "message_count": {"$sum": 1},
            "last_activity": {"$max": "$created_at"},
            "created_at": {"$min": "$created_at"},
        }},
        {"$limit": 50},
    ]
    sessions = await db.chats.aggregate(pipeline).to_list(50)
    return [
        {
            "id": s["_id"],
            "title": s["first_message"][:50] + ("..." if len(s["first_message"]) > 50 else ""),
            "message_count": s["message_count"],
            "last_activity": s["last_activity"].isoformat(),
            "created_at": s["created_at"].isoformat(),
        }
        for s in sessions
    ]


@router.delete("/chat/session/{session_id}")
async def delete_session(
    session_id: str,
    current_user=Depends(get_current_user),
    db=Depends(get_db),
):
    """Delete a chat session and all its messages."""
    result = await db.chats.delete_many({
        "session_id": session_id,
        "user_id": current_user["_id"],
    })
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Session not found")
    return {"message": f"Deleted {result.deleted_count} messages"}

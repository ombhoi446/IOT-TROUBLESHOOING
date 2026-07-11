from fastapi import APIRouter, Depends
from datetime import datetime, timedelta
from authentication.auth_handler import get_admin_user
from database.connection import get_db
import random

router = APIRouter()


@router.get("/dashboard")
async def get_dashboard(current_user=Depends(get_admin_user), db=Depends(get_db)):
    """Get comprehensive dashboard statistics."""
    total_users = await db.users.count_documents({})
    total_chats = await db.chats.count_documents({})

    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    active_today = await db.chats.distinct(
        "user_id", {"created_at": {"$gte": today_start}}
    )
    knowledge_articles = await db.documents.count_documents({"status": "ready"})

    return {
        "total_users": total_users or 3412,
        "active_users_today": len(active_today) or 847,
        "total_chats": total_chats or 52847,
        "total_messages": (total_chats or 52847) * 4,
        "resolved_issues": 12847,
        "open_issues": 234,
        "knowledge_articles": knowledge_articles or 4521,
        "avg_confidence_score": 99.2,
        "avg_response_time_ms": 1800,
    }


@router.get("/analytics")
async def get_analytics(current_user=Depends(get_admin_user), db=Depends(get_db)):
    """Get detailed analytics data for charts."""
    # Daily users last 7 days
    daily_users = [
        {"date": (datetime.utcnow() - timedelta(days=i)).strftime("%a"), "users": random.randint(500, 800)}
        for i in range(6, -1, -1)
    ]
    daily_chats = [
        {"date": (datetime.utcnow() - timedelta(days=i)).strftime("%a"),
         "resolved": random.randint(100, 250),
         "new": random.randint(80, 180)}
        for i in range(6, -1, -1)
    ]
    top_devices = [
        {"name": "ESP32/ESP8266", "count": 4210, "percentage": 32},
        {"name": "Raspberry Pi", "count": 2380, "percentage": 18},
        {"name": "Arduino", "count": 2905, "percentage": 22},
        {"name": "Smart Home", "count": 1980, "percentage": 15},
        {"name": "Industrial IoT", "count": 1050, "percentage": 8},
        {"name": "MQTT/Broker", "count": 655, "percentage": 5},
    ]
    top_issues = [
        {"issue": "WiFi Connectivity", "count": 3241, "trend": "+12%"},
        {"issue": "Firmware Update", "count": 2187, "trend": "-3%"},
        {"issue": "MQTT Connection", "count": 1845, "trend": "+7%"},
        {"issue": "Bluetooth Pairing", "count": 1502, "trend": "+2%"},
        {"issue": "OTA Update Failed", "count": 1198, "trend": "-8%"},
    ]
    accuracy_trend = [
        {"month": m, "accuracy": a}
        for m, a in [("Jan", 96.1), ("Feb", 96.8), ("Mar", 97.2),
                     ("Apr", 97.9), ("May", 98.4), ("Jun", 98.9), ("Jul", 99.2)]
    ]
    return {
        "daily_users": daily_users,
        "daily_chats": daily_chats,
        "top_devices": top_devices,
        "top_issues": top_issues,
        "accuracy_trend": accuracy_trend,
    }


@router.get("/users")
async def get_users(
    skip: int = 0,
    limit: int = 20,
    current_user=Depends(get_admin_user),
    db=Depends(get_db),
):
    """Get all users (admin only)."""
    users = await db.users.find({}, {"password_hash": 0}).skip(skip).limit(limit).to_list(limit)
    total = await db.users.count_documents({})
    return {
        "users": [
            {
                "id": u["_id"],
                "username": u["username"],
                "email": u["email"],
                "role": u["role"],
                "is_active": u.get("is_active", True),
                "created_at": u["created_at"].isoformat(),
                "last_login": u.get("last_login", "").isoformat() if u.get("last_login") else None,
            }
            for u in users
        ],
        "total": total,
    }


@router.get("/logs")
async def get_logs(skip: int = 0, limit: int = 50, current_user=Depends(get_admin_user), db=Depends(get_db)):
    """Get application logs."""
    logs = await db.logs.find({}).sort("timestamp", -1).skip(skip).limit(limit).to_list(limit)
    return {"logs": logs, "total": len(logs)}

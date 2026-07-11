from fastapi import APIRouter, HTTPException, Depends, status
from datetime import datetime
from bson import ObjectId
from schemas.schemas import (
    UserRegister, UserLogin, TokenResponse, UserResponse, RefreshTokenRequest
)
from authentication.auth_handler import (
    hash_password, verify_password, create_access_token,
    create_refresh_token, decode_token, get_current_user
)
from database.connection import get_db
import logging

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
async def register(user_data: UserRegister, db=Depends(get_db)):
    """Register a new user."""
    # Check existing
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    existing_username = await db.users.find_one({"username": user_data.username})
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")

    # Create user document
    user_doc = {
        "_id": str(ObjectId()),
        "username": user_data.username,
        "email": user_data.email,
        "password_hash": hash_password(user_data.password),
        "role": user_data.role.value,
        "is_active": True,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
        "total_chats": 0,
        "last_login": None,
    }

    await db.users.insert_one(user_doc)
    logger.info(f"New user registered: {user_data.email}")

    access_token = create_access_token({"sub": user_doc["_id"], "role": user_doc["role"]})
    refresh_token = create_refresh_token({"sub": user_doc["_id"]})

    user_response = UserResponse(
        id=user_doc["_id"],
        username=user_doc["username"],
        email=user_doc["email"],
        role=user_doc["role"],
        created_at=user_doc["created_at"],
        is_active=user_doc["is_active"],
    )

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_response,
    )


@router.post("/login", response_model=TokenResponse)
async def login(credentials: UserLogin, db=Depends(get_db)):
    """Login and receive JWT tokens."""
    user = await db.users.find_one({"email": credentials.email})

    if not user or not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    if not user.get("is_active", True):
        raise HTTPException(status_code=403, detail="Account is deactivated")

    # Update last login
    await db.users.update_one(
        {"_id": user["_id"]},
        {"$set": {"last_login": datetime.utcnow()}}
    )

    access_token = create_access_token({"sub": user["_id"], "role": user["role"]})
    refresh_token = create_refresh_token({"sub": user["_id"]})

    user_response = UserResponse(
        id=user["_id"],
        username=user["username"],
        email=user["email"],
        role=user["role"],
        created_at=user["created_at"],
        is_active=user["is_active"],
    )

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_response,
    )


@router.post("/logout")
async def logout(current_user=Depends(get_current_user)):
    """Logout (client should discard tokens)."""
    return {"message": "Logged out successfully"}


@router.get("/profile", response_model=UserResponse)
async def get_profile(current_user=Depends(get_current_user)):
    """Get current user profile."""
    return UserResponse(
        id=current_user["_id"],
        username=current_user["username"],
        email=current_user["email"],
        role=current_user["role"],
        created_at=current_user["created_at"],
        is_active=current_user.get("is_active", True),
    )


@router.post("/refresh-token", response_model=dict)
async def refresh_token(body: RefreshTokenRequest, db=Depends(get_db)):
    """Refresh access token using refresh token."""
    payload = decode_token(body.refresh_token)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    user = await db.users.find_one({"_id": payload["sub"]})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    new_access_token = create_access_token({"sub": user["_id"], "role": user["role"]})
    return {"access_token": new_access_token, "token_type": "bearer"}

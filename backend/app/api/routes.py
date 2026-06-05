from __future__ import annotations
from typing import Optional, List, Dict
import uuid
import logging
from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from bson import ObjectId
from app.services.llm import get_ai_response
from app.core.database import get_userchats

logger = logging.getLogger(__name__)
router = APIRouter()


# ── Helpers ──────────────────────────────────────────────────────────────────

def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()

def serialize(doc: dict) -> dict:
    """Convert MongoDB doc to JSON-serializable dict."""
    doc["_id"] = str(doc["_id"])
    return doc


# ── Schemas ───────────────────────────────────────────────────────────────────

class NewChatRequest(BaseModel):
    clerkId: str
    email: str

class ChatMessageRequest(BaseModel):
    clerkId: str
    email: str
    sessionId: str
    message: str


# ── Routes ────────────────────────────────────────────────────────────────────

@router.get("/health")
async def health():
    return {"status": "ok"}


@router.post("/api/chat/new")
async def new_chat(req: NewChatRequest):
    """Create a new empty chat session, return sessionId."""
    col = get_userchats()
    session_id = str(uuid.uuid4())
    doc = {
        "clerkId": req.clerkId,
        "email": req.email,
        "sessionId": session_id,
        "title": "New Chat",
        "messages": [],
        "createdAt": now_iso(),
        "updatedAt": now_iso(),
    }
    await col.insert_one(doc)
    return {"sessionId": session_id}


@router.post("/api/chat/message")
async def send_message(req: ChatMessageRequest):
    """Persist user message → call LLM → persist response → return response."""
    col = get_userchats()
    session = await col.find_one({"sessionId": req.sessionId, "clerkId": req.clerkId})
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    user_msg = {"role": "user", "content": req.message, "timestamp": now_iso()}

    # Save user message immediately
    await col.update_one(
        {"sessionId": req.sessionId},
        {
            "$push": {"messages": user_msg},
            "$set": {
                "updatedAt": now_iso(),
                # Auto-title from first user message
                **({"title": req.message[:60]} if len(session["messages"]) == 0 else {}),
            },
        },
    )

    # Build context for LLM (system + last 10 messages + new user message)
    history = session["messages"][-10:]
    llm_messages = [{"role": "system", "content": "You are a helpful AI assistant."}]
    llm_messages += [{"role": m["role"], "content": m["content"]} for m in history]
    llm_messages.append({"role": "user", "content": req.message})

    try:
        response_text = await get_ai_response(llm_messages)
    except Exception as e:
        logger.error(f"LLM error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

    assistant_msg = {"role": "assistant", "content": response_text, "timestamp": now_iso()}

    # Save assistant response
    await col.update_one(
        {"sessionId": req.sessionId},
        {"$push": {"messages": assistant_msg}, "$set": {"updatedAt": now_iso()}},
    )

    return {"response": response_text, "sessionId": req.sessionId}


@router.get("/api/chat/history/{clerkId}")
async def get_history(clerkId: str):
    """Return all sessions for a user (without full messages for performance)."""
    col = get_userchats()
    cursor = col.find(
        {"clerkId": clerkId},
        {"messages": 0}  # exclude messages for list view
    ).sort("updatedAt", -1)
    sessions = []
    async for doc in cursor:
        sessions.append(serialize(doc))
    return {"sessions": sessions}


@router.get("/api/chat/session/{sessionId}")
async def get_session(sessionId: str):
    """Return full conversation for a session."""
    col = get_userchats()
    doc = await col.find_one({"sessionId": sessionId})
    if not doc:
        raise HTTPException(status_code=404, detail="Session not found")
    return serialize(doc)


@router.delete("/api/chat/session/{sessionId}")
async def delete_session(sessionId: str):
    """Delete a chat session."""
    col = get_userchats()
    result = await col.delete_one({"sessionId": sessionId})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Session not found")
    return {"deleted": True}


@router.get("/user")
async def user():
    return {"message": "User endpoint ready"}

from __future__ import annotations
from typing import List, Dict
import httpx
from app.core.config import settings

OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

async def get_ai_response(messages: List[Dict]) -> str:
    headers = {
        "Authorization": f"Bearer {settings.OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "AI Assistant",
    }
    payload = {
        "model": settings.OPENROUTER_MODEL,
        "messages": messages,
    }
    async with httpx.AsyncClient(timeout=60) as client:
        res = await client.post(OPENROUTER_URL, json=payload, headers=headers)
        res.raise_for_status()
        data = res.json()
        return data["choices"][0]["message"]["content"]

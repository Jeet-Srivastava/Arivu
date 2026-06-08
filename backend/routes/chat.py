from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

class ChatRequest(BaseModel):
    query: str

class ChatResponse(BaseModel):
    answer: str
    category: str
    mediaQuery: str

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(payload: ChatRequest):
    query = payload.query.strip()
    if not query:
        raise HTTPException(status_code=400, detail="Query cannot be empty")
    
    # Mock response for Phase 1 verification
    return ChatResponse(
        answer=f"Hi there! This is a mock connection test response for query: '{query}'.",
        category="general",
        mediaQuery=query
    )

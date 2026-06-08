from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.groq_service import generate_ai_response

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
    
    # Process query using Llama 3.1 via Groq
    ai_response = await generate_ai_response(query)
    
    return ChatResponse(
        answer=ai_response["answer"],
        category=ai_response["category"],
        mediaQuery=ai_response["mediaQuery"]
    )

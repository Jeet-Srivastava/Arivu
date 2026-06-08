import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Import routes
from routes.chat import router as chat_router

# Load env variables
load_dotenv()

app = FastAPI(
    title="Arivu AI Backend",
    description="Multimodal AI Assistant Backend API",
    version="1.0.0"
)

# CORS configuration
# React Vite runs on http://localhost:5173 by default
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(chat_router)

@app.get("/")
def home():
    return {
        "status": "online",
        "message": "Arivu AI Backend is running smoothly."
    }

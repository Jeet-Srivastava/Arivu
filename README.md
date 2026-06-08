# Arivu AI — Modern Multimodal AI Assistant

Arivu AI is a lightweight, responsive, and visually polished multimodal AI assistant built with a **React + Vite** frontend and **FastAPI** backend. It leverages the free tier of the **Groq API** (running `llama-3.1-8b-instant`) for instant responses and smart query classification, and the **Pexels API** to contextually retrieve and render matching high-quality media.

It features a premium dark glassmorphic UI, browser-native Speech Recognition, micro-animations, and clean component isolation.

---

## 🚀 Key Features
1. **Dynamic Multimedia Integration:** The assistant classifies queries into categories: `person`, `place`, `object`, `tutorial`, `coding`, and `general`. If a query falls under `person`, `place`, or `object` (and optionally `tutorial`), it automatically queries Pexels for a visual card.
2. **Hands-free Voice Input:** Utilizes native browser speech recognition (`window.SpeechRecognition`) to convert spoken queries directly to text, allowing users to review and edit queries before sending them.
3. **Sleek Glassmorphic Layout:** Built with a dark futuristic theme using custom vanilla CSS variables, keyframe animations, loading states, and custom responsive layouts.
4. **Interview Ready:** Clean folder structures, minimal external dependencies, and simple, human-written codebase design.

---

## 🛠️ Tech Stack & Directory Structure

```text
arivu-ai/
├── package.json         # React & Vite packages
├── vite.config.js       # Vite build configurations
├── index.html           # Main HTML with SEO tags
├── src/                 # React Frontend
│   ├── main.jsx
│   ├── App.jsx          # State hub & orchestrator
│   ├── index.css        # Glassmorphic dark styling & keyframe animations
│   ├── components/      # UI components
│   │   ├── ChatMessage.jsx
│   │   ├── InputArea.jsx
│   │   └── TypingIndicator.jsx
│   ├── services/        # Service clients
│   │   ├── api.js       # Axios requests to FastAPI
│   │   └── pexels.js    # Image query fetchers
│   └── hooks/
│       └── useSpeechToText.js # SpeechRecognition hook wrapper
└── backend/             # FastAPI Backend
    ├── main.py          # CORS configurations & startup
    ├── requirements.txt # Python packages
    ├── routes/
    │   └── chat.py      # Chat query router endpoint
    └── services/
        └── groq_service.py # Prompt engineering & Groq JSON completions
```

---

## 📦 Local Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Python](https://www.python.org/) (v3.9+ recommended)

### 1. Get Free API Credentials
- **Groq API Key:** Sign up for free at the [Groq Console](https://console.groq.com/) and create an API Key.
- **Pexels API Key:** Sign up for free at the [Pexels Developer Portal](https://www.pexels.com/api/) to get your search credentials.

### 2. Configure Backend Server
Open your terminal and run:
```bash
# Navigate to the backend folder
cd backend

# Create a virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows, use: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create your local configuration file
cp .env.example .env
```
Edit `backend/.env` and insert your credentials:
```env
GROQ_API_KEY=gsk_your_actual_key_here
PORT=8000
```
Start the backend server:
```bash
uvicorn main:app --port 8000 --reload
```
The backend API will be live at `http://localhost:8000`.

### 3. Configure Frontend Application
In a separate terminal tab:
```bash
# In the repository root, install dependencies
npm install

# Create your local configuration file
cp .env.example .env
```
Edit `.env` and configure:
```env
VITE_API_URL=http://localhost:8000
VITE_PEXELS_API_KEY=your_actual_pexels_key_here
```
Run the frontend:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 🎨 Architecture & Communication Flow

```mermaid
sequenceDiagram
    participant User
    participant React Frontend
    participant FastAPI Backend
    participant Groq API
    participant Pexels API

    User->>React Frontend: Submits typed or spoken text
    Note over React Frontend: speech recognition converts to editable text
    React Frontend->>FastAPI Backend: POST /chat { query }
    FastAPI Backend->>Groq API: Request Completion (Llama 3.1 8b)
    Note over Groq API: Enforce JSON response schema
    Groq API-->>FastAPI Backend: Return {"answer", "category", "mediaQuery"}
    FastAPI Backend-->>React Frontend: Return formatted structured response
    alt Category is person, place, or object
        React Frontend->>Pexels API: GET search?query={mediaQuery}
        Pexels API-->>React Frontend: Return first matching photo URL
    end
    React Frontend-->>User: Render chat bubble + visual media card
```

---

## ☁️ Deployment Guide

### Frontend (Vercel)
1. Push your project to a GitHub repository.
2. Sign into [Vercel](https://vercel.com/) and import your project.
3. Configure the **Build Command** as `npm run build` and **Output Directory** as `dist`.
4. Add the Environment Variables:
   - `VITE_API_URL`: Set this to your deployed Render backend URL.
   - `VITE_PEXELS_API_KEY`: Your Pexels Key.
5. Click **Deploy**.

### Backend (Render Free Tier)
1. Sign into [Render](https://render.com/) and create a new **Web Service**.
2. Connect your GitHub repository.
3. Select Environment as `Python 3`.
4. Configure Build and Start command:
   - **Build Command:** `pip install -r backend/requirements.txt`
   - **Start Command:** `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Under Environment variables, add:
   - `GROQ_API_KEY`: Your Groq Key.
6. Click **Deploy Web Service**.

---

## ✨ Future Improvements
For developers looking to scale or adapt the system in interviews:
- **Conversational Memory:** Storing session messages on the backend or inside local browser storage to support multi-turn context.
- **Streaming Responses:** Implementing FastAPI's `StreamingResponse` with server-sent events (SSE) to render words on the screen in real-time as they generate.
- **Video Search:** Integrating Pexels Video Search to conditionally embed relevant video clips or tutorial guides.
- **Multilingual Transcription:** Customizing the voice recognition locales dynamically based on target browser language settings.

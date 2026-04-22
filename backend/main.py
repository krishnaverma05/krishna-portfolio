from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# Allow requests from the frontend domain
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",           # Vite dev server
        "https://krishna-verma.vercel.app", # Production frontend — update with real domain
        "*",                               # Temporarily allow all during testing
    ],
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["*"],
)

HF_SPACE_URL = os.getenv(
    "HF_SPACE_URL",
    "https://verma-krishna-career-conversations.hf.space"
)

class ChatRequest(BaseModel):
    message: str
    history: list = []   # List of [user_msg, bot_reply] pairs

@app.post("/api/chat")
async def chat(req: ChatRequest):
    """
    Proxy the message to the HuggingFace Gradio Space and return the reply.
    Gradio's /api/predict endpoint expects: {"data": [message, history]}
    """
    payload = {"data": [req.message, req.history]}
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                f"{HF_SPACE_URL}/api/predict",
                json=payload,
                headers={"Content-Type": "application/json"},
            )
            response.raise_for_status()
            data = response.json()
            # Gradio returns {"data": [reply_text, updated_history]}
            reply = data["data"][0] if data.get("data") else "No response."
            return {"reply": reply}
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="HuggingFace Space timed out.")
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=502, detail=f"HuggingFace error: {e.response.status_code}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health():
    return {"status": "ok"}

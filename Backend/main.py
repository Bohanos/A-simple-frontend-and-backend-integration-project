import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# CORS configuration matching your Live Server port
ALLOWED_ORIGIN = os.getenv("FRONTEND_URL", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[ALLOWED_ORIGIN,"http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Pydantic schema for strict data validation
class BioRequest(BaseModel):
    name: str
    role: str
    fun_fact: str

@app.post("/bio")
def create_bio(payload: BioRequest):
    name = payload.name
    role = payload.role
    fun_fact = payload.fun_fact
    
    greeting = f"Welcome aboard, {name}! Awesome to have you here."
    
    role_lower = role.lower().strip()
    if "developer" in role_lower:
        card_color = "#007bff"  # Blue
    elif "designer" in role_lower:
        card_color = "#6f42c1"  # Purple
    elif "student" in role_lower:
        card_color = "#28a745"  # Green
    else:
        card_color = "#fd7e14"  # Orange (Anything else)

    return {
        "name": name,
        "role": role,
        "fun_fact": fun_fact,
        "greeting": greeting,
        "card_color": card_color
    }
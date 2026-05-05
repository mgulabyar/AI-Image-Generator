from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.config.db import connect_to_mongo, close_mongo
from app.routes import ai_routes
import uvicorn

# Modern Lifespan Handler
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to DB
    await connect_to_mongo()
    yield
    # Shutdown: Close DB
    await close_mongo()

app = FastAPI(title="No-Code AI Image Portal Backend", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes register karna
app.include_router(ai_routes.router, prefix="/api/ai")

@app.get("/")
def home():
    return {"status": "AI Image Engine Live", "engine": "FastAPI + MongoDB"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
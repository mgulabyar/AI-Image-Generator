from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.huggingface import generate_ai_image
from app.config.db import db_instance
from datetime import datetime

router = APIRouter()

class ImageRequest(BaseModel):
    prompt: str

@router.post("/generate")
async def create_image(req: ImageRequest):
    # 1. Image Generate karna
    image_url = await generate_ai_image(req.prompt)
    
    if not image_url:
        # User ko guide karna ke dobara try karein
        raise HTTPException(
            status_code=503, 
            detail="AI Engine is warming up. Please try again in 30 seconds."
        )

    # 2. Database me save (History)
    new_record = {
        "prompt": req.prompt,
        "image_data": image_url,
        "created_at": datetime.utcnow()
    }
    await db_instance.db.history.insert_one(new_record)

    return {"status": "success", "image": image_url}
@router.get("/history")
async def get_history():
    # User ki purani images nikalna
    cursor = db_instance.db.history.find().sort("created_at", -1)
    history = []
    async for doc in cursor:
        doc["_id"] = str(doc["_id"]) # ObjectId fix
        history.append(doc)
    return {"history": history}
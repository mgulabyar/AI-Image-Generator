import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

class MongoDB:
    client: AsyncIOMotorClient = None
    db = None

db_instance = MongoDB()

async def connect_to_mongo():
    # MongoDB se dosti karwana
    db_instance.client = AsyncIOMotorClient(os.getenv("MONGO_URI"))
    db_instance.db = db_instance.client[os.getenv("DB_NAME")]
    print("✓ Successfully connected to MongoDB")

async def close_mongo():
    db_instance.client.close()
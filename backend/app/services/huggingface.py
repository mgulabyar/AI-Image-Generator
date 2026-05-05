import requests
import os
import base64
import asyncio
from dotenv import load_dotenv

load_dotenv()

# Strategy 1: Hugging Face (Standard)
HF_API_URL = "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1"
headers = {"Authorization": f"Bearer {os.getenv('HUGGINGFACE_API_KEY')}"}

async def generate_ai_image(prompt: str):
    # --- Pehle Hugging Face Try Karte Hain ---
    print(f"🚀 Attempting Hugging Face Generation for: {prompt}")
    try:
        response = requests.post(HF_API_URL, headers=headers, json={"inputs": prompt}, timeout=30)
        
        if response.status_code == 200:
            print("✅ Hugging Face Success!")
            encoded_string = base64.b64encode(response.content).decode('utf-8')
            return f"data:image/png;base64,{encoded_string}"
        
        elif response.status_code == 503:
            print("⚠ Hugging Face is loading... switching to Fallback Engine.")
        else:
            print(f"❌ Hugging Face Error {response.status_code}. Switching to Fallback.")
            
    except Exception as e:
        print(f"❌ Hugging Face Connection Failed: {e}")

    # --- Strategy 2: Pollinations.ai (Plan B - 100% Guaranteed & Free) ---
    print("🔄 Initializing Fallback Engine (Pollinations.ai)...")
    try:
        # Isme API key ki zaroorat nahi hoti aur ye fast hai
        fallback_url = f"https://image.pollinations.ai/prompt/{requests.utils.quote(prompt)}?width=512&height=512&nologo=true"
        
        response = requests.get(fallback_url, timeout=30)
        
        if response.status_code == 200:
            print("✅ Fallback Engine Success!")
            encoded_string = base64.b64encode(response.content).decode('utf-8')
            return f"data:image/png;base64,{encoded_string}"
            
    except Exception as e:
        print(f"❌ Fallback Engine also failed: {e}")

    return None
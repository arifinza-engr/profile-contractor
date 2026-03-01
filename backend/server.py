from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import re
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr, field_validator
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="Aurelius Prime Construction API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ============ Models ============

class ContactFormRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    company: Optional[str] = Field(None, max_length=100)
    message: str = Field(..., min_length=10, max_length=2000)
    
    @field_validator('name')
    @classmethod
    def validate_name(cls, v):
        if not v.strip():
            raise ValueError('Name cannot be empty')
        return v.strip()
    
    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v):
        if v is None:
            return v
        # Basic phone validation - allows numbers, spaces, dashes, plus sign, parentheses
        cleaned = re.sub(r'[\s\-\(\)]', '', v)
        if cleaned and not re.match(r'^\+?[0-9]{7,15}$', cleaned):
            raise ValueError('Invalid phone number format')
        return v
    
    @field_validator('message')
    @classmethod
    def validate_message(cls, v):
        if not v.strip():
            raise ValueError('Message cannot be empty')
        return v.strip()

class ContactFormResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str
    status: str
    message: str
    timestamp: str

class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    message: str
    status: str = "pending"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

# ============ Routes ============

@api_router.get("/")
async def root():
    return {"message": "Aurelius Prime Construction API", "status": "operational"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "aurelius-prime-api"}

@api_router.post("/contact", response_model=ContactFormResponse)
async def submit_contact_form(form_data: ContactFormRequest):
    """
    Handle contact form submission.
    Currently using mock response - can be connected to SendGrid later.
    """
    try:
        # Create submission record
        submission = ContactSubmission(
            name=form_data.name,
            email=form_data.email,
            phone=form_data.phone,
            company=form_data.company,
            message=form_data.message,
            status="received"
        )
        
        # Store in MongoDB
        doc = submission.model_dump()
        await db.contact_submissions.insert_one(doc)
        
        # TODO: Integrate SendGrid here when API key is available
        # For now, return success response (MOCKED)
        
        return ContactFormResponse(
            id=submission.id,
            status="success",
            message="Thank you for your inquiry. Our team will contact you within 24 hours.",
            timestamp=submission.created_at
        )
        
    except Exception as e:
        logging.error(f"Contact form submission error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="An error occurred while processing your request. Please try again."
        )

@api_router.get("/contact/submissions", response_model=List[ContactSubmission])
async def get_contact_submissions():
    """Get all contact form submissions (admin endpoint)"""
    submissions = await db.contact_submissions.find({}, {"_id": 0}).to_list(1000)
    return submissions

# ============ App Configuration ============

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

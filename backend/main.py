from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import os
from datetime import datetime
import json
from openai import AsyncOpenAI
from anthropic import AsyncAnthropic
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from database import engine, Base, get_db
from models import ResumeModel
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables on startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

app = FastAPI(
    title="Premium Resume Builder API",
    description="Offline-first resume builder with AI-powered features",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Models
class ResumeSection(BaseModel):
    id: str
    type: str
    title: str
    content: Dict[str, Any]
    position: Optional[Dict[str, float]] = None
    size: Optional[Dict[str, float]] = None

class Resume(BaseModel):
    id: Optional[str] = None
    user_id: Optional[str] = None
    title: str
    personal_info: Dict[str, str]
    sections: List[ResumeSection]
    template_id: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

class AIRequest(BaseModel):
    prompt: str
    context: Optional[str] = None
    type: str  # 'write', 'improve', 'summarize'

class ATSScoreRequest(BaseModel):
    resume_text: str
    job_description: Optional[str] = None

class FullResumeRequest(BaseModel):
    fullName: str
    email: str
    role: str
    experienceLevel: str
    skills: str
    currentCompany: str
    education: str
    bio: Optional[str] = None

# API Routes
@app.get("/")
async def root():
    return {
        "message": "Premium Resume Builder API",
        "version": "1.0.0",
        "status": "operational"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

# Resume Management
@app.post("/api/resumes")
async def create_resume(resume: Resume, db: AsyncSession = Depends(get_db)):
    """Create a new resume"""
    try:
        if not resume.id:
            resume.id = f"resume_{datetime.now().timestamp()}"
        
        # Create DB model
        db_resume = ResumeModel(
            id=resume.id,
            user_id=resume.user_id,
            title=resume.title,
            personal_info=resume.personal_info,
            sections=[s.dict() for s in resume.sections],
            template_id=resume.template_id,
            created_at=datetime.now(),
            updated_at=datetime.now()
        )
        
        db.add(db_resume)
        await db.commit()
        await db.refresh(db_resume)
        
        # Convert back to Pydantic model for response
        resume.created_at = db_resume.created_at
        resume.updated_at = db_resume.updated_at
        
        return {
            "success": True,
            "resume": resume.dict(),
            "message": "Resume created successfully"
        }
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/resumes/{resume_id}")
async def get_resume(resume_id: str, db: AsyncSession = Depends(get_db)):
    """Get a specific resume"""
    result = await db.execute(select(ResumeModel).where(ResumeModel.id == resume_id))
    db_resume = result.scalars().first()
    
    if not db_resume:
        raise HTTPException(status_code=404, detail="Resume not found")
        
    return {
        "success": True,
        "resume": {
            "id": db_resume.id,
            "title": db_resume.title,
            "personal_info": db_resume.personal_info,
            "sections": db_resume.sections,
            "template_id": db_resume.template_id,
            "created_at": db_resume.created_at,
            "updated_at": db_resume.updated_at
        }
    }

@app.put("/api/resumes/{resume_id}")
async def update_resume(resume_id: str, resume: Resume, db: AsyncSession = Depends(get_db)):
    """Update an existing resume"""
    try:
        result = await db.execute(select(ResumeModel).where(ResumeModel.id == resume_id))
        db_resume = result.scalars().first()
        
        if not db_resume:
            raise HTTPException(status_code=404, detail="Resume not found")
        
        # Update fields
        db_resume.title = resume.title
        db_resume.personal_info = resume.personal_info
        db_resume.sections = [s.dict() for s in resume.sections]
        db_resume.template_id = resume.template_id
        db_resume.updated_at = datetime.now()
        
        await db.commit()
        await db.refresh(db_resume)
        
        return {
            "success": True,
            "resume": {
                "id": db_resume.id,
                "title": db_resume.title,
                "personal_info": db_resume.personal_info,
                "sections": db_resume.sections,
                "template_id": db_resume.template_id,
                "created_at": db_resume.created_at,
                "updated_at": db_resume.updated_at
            },
            "message": "Resume updated successfully"
        }
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/resumes/{resume_id}")
async def delete_resume(resume_id: str, db: AsyncSession = Depends(get_db)):
    """Delete a resume"""
    try:
        result = await db.execute(select(ResumeModel).where(ResumeModel.id == resume_id))
        db_resume = result.scalars().first()
        
        if not db_resume:
            raise HTTPException(status_code=404, detail="Resume not found")
            
        await db.delete(db_resume)
        await db.commit()
        
        return {
            "success": True,
            "message": "Resume deleted successfully"
        }
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

# AI Features
@app.post("/api/ai/generate")
async def ai_generate(request: AIRequest):
    """Generate content using AI"""
    try:
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
             # Fallback to mock if no key provided (for testing/safety)
             if request.type == "write":
                content = "AI generation requires an API key in .env. Please configure OPENAI_API_KEY."
             else:
                content = "Mock response: API key missing."
             return {"success": False, "content": content, "error": "Missing OpenAI API Key"}

        client = AsyncOpenAI(api_key=api_key)
        
        system_prompt = "You are an expert resume writer. "
        user_prompt = f"Task: {request.type}\nContext: {request.context}\nPrompt: {request.prompt}"

        response = await client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.7,
            max_tokens=200
        )
        
        content = response.choices[0].message.content.strip()
        
        return {
            "success": True,
            "content": content,
            "tokens_used": response.usage.total_tokens
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/ats-score")
async def calculate_ats_score(request: ATSScoreRequest):
    """Calculate ATS compatibility score"""
    try:
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            return {"success": False, "error": "Missing OpenAI API Key"}

        client = AsyncOpenAI(api_key=api_key)
        
        system_prompt = """You are an ATS (Applicant Tracking System) expert. Analyze the resume against the job description. 
        Return ONLY a JSON object with this exact structure:
        {
            "overall_score": <number 0-100>,
            "keyword_score": <number 0-100>,
            "formatting_score": <number 0-100>,
            "length_score": <number 0-100>,
            "suggestions": [{"type": "keyword|formatting|content", "severity": "low|medium|high", "message": "string", "impact": <number>}],
            "strengths": ["string"],
            "weaknesses": ["string"]
        }"""
        
        user_prompt = f"Resume Text: {request.resume_text[:4000]}\n\nJob Description: {request.job_description[:4000] if request.job_description else 'General Evaluation'}"

        response = await client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.2,
            response_format={"type": "json_object"}
        )
        
        score_data = json.loads(response.choices[0].message.content)
        
        return {
            "success": True,
            "score": score_data
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Error: {str(e)}")

@app.post("/api/ai/create-full-resume")
async def create_full_resume(request: FullResumeRequest):
    """Generate a full resume structure using AI"""
    try:
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            return {
                "success": True,
                "resume": {
                    "title": f"{request.fullName}'s Resume",
                    "personal_info": {"name": request.fullName, "email": request.email, "role": request.role},
                    "sections": [
                        {"id": "s1", "type": "summary", "title": "Summary", "content": {"text": "Professional summary placeholder."}, "position": {"x": 0, "y": 0}, "size": {"width": 100, "height": 20}},
                        {"id": "s2", "type": "experience", "title": "Experience", "content": {"title": request.role, "company": request.currentCompany}, "position": {"x": 0, "y": 0}, "size": {"width": 100, "height": 40}}
                    ]
                },
                "warning": "Default structure returned (API Key missing)"
            }

        client = AsyncOpenAI(api_key=api_key)
        
        system_prompt = """You are an expert resume writer. Generate a complete resume in JSON format.
        Structure:
        {
            "title": "Resume Title",
            "personal_info": {"name": "...", "email": "...", "role": "..."},
            "sections": [
                {"id": "string", "type": "summary|experience|education|skills", "title": "...", "content": {...}}
            ]
        }
        For 'experience', content should have 'title', 'company', 'description'.
        For 'education', content should have 'school', 'degree'.
        For 'skills', content should have 'items' (list of strings).
        For 'summary', content should have 'text'.
        """
        
        user_prompt = f"Create a professional resume for {request.fullName}. Role: {request.role}. Level: {request.experienceLevel}. Skills: {request.skills}. Company: {request.currentCompany}. Education: {request.education}. Bio: {request.bio}"

        response = await client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.7,
            response_format={"type": "json_object"}
        )
        
        resume_data = json.loads(response.choices[0].message.content)
        
        # Ensure IDs are present
        for i, section in enumerate(resume_data.get("sections", [])):
            if "id" not in section:
                section["id"] = f"ai_sec_{i}"
            if "position" not in section:
                section["position"] = {"x": 0, "y": 0}
            if "size" not in section:
                section["size"] = {"width": 100, "height": 20}

        return {
            "success": True,
            "resume": resume_data
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Error: {str(e)}")

# Template Management
@app.get("/api/templates")
async def get_templates():
    """Get all available templates"""
    templates = [
        {
            "id": "minimal-student",
            "name": "Minimal Student",
            "category": "No Experience",
            "description": "Clean design perfect for students with no work experience",
            "preview_url": "/templates/minimal-student.jpg",
            "featured": False
        },
        {
            "id": "internship-pro",
            "name": "Internship Pro",
            "category": "With Internships",
            "description": "Highlight your internship experience effectively",
            "preview_url": "/templates/internship-pro.jpg",
            "featured": True
        },
        {
            "id": "fresher-elite",
            "name": "Fresher Elite",
            "category": "Professional",
            "description": "Professional template for fresh graduates",
            "preview_url": "/templates/fresher-elite.jpg",
            "featured": True
        }
    ]
    
    return {
        "success": True,
        "templates": templates
    }

@app.get("/api/templates/{template_id}")
async def get_template(template_id: str):
    """Get a specific template"""
    # In production, fetch template structure from database
    return {
        "success": True,
        "template": {
            "id": template_id,
            "name": "Template Name",
            "structure": {
                "sections": [],
                "styles": {}
            }
        }
    }

# Export functionality
@app.post("/api/export/pdf")
async def export_to_pdf(resume: Resume):
    """Export resume to PDF"""
    try:
        # In production, generate actual PDF
        return {
            "success": True,
            "download_url": f"/downloads/{resume.id}.pdf",
            "message": "PDF generated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": exc.detail
        }
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

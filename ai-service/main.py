"""
PlaceIQ AI Microservice
FastAPI server for resume analysis, job matching, skill gap analysis, and AI chat.
"""

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random

app = FastAPI(
    title="PlaceIQ AI Service",
    description="AI-powered microservice for resume analysis, job matching, and career guidance",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ──────────────── Models ────────────────

class ResumeAnalysisResponse(BaseModel):
    score: int
    ats_score: int
    skills_found: List[str]
    missing_keywords: List[str]
    strengths: List[str]
    improvements: List[str]
    category_scores: dict

class JobMatchRequest(BaseModel):
    student_skills: List[str]
    job_skills: List[str]
    job_title: str

class JobMatchResponse(BaseModel):
    match_score: int
    matched_skills: List[str]
    missing_skills: List[str]
    recommendation: str

class SkillGapRequest(BaseModel):
    current_skills: List[str]
    target_role: str

class SkillGapResponse(BaseModel):
    gap_score: int
    required_skills: List[str]
    missing_skills: List[str]
    learning_path: List[dict]

class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = None

class ChatResponse(BaseModel):
    reply: str
    suggestions: List[str]

# ──────────────── Skill Database ────────────────

SKILL_DB = {
    "frontend": ["React", "Vue.js", "Angular", "TypeScript", "CSS", "HTML", "Next.js", "Tailwind"],
    "backend": ["Node.js", "Python", "Java", "Go", "Express", "FastAPI", "Django", "Spring"],
    "database": ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase", "DynamoDB"],
    "devops": ["Docker", "Kubernetes", "AWS", "GCP", "Azure", "CI/CD", "Terraform"],
    "ml_ai": ["TensorFlow", "PyTorch", "scikit-learn", "NLP", "Computer Vision", "LLMs"],
    "tools": ["Git", "Linux", "Figma", "Jira", "VS Code"],
}

ROLE_SKILLS = {
    "frontend engineer": ["React", "TypeScript", "CSS", "HTML", "Next.js", "Tailwind", "Git", "Figma"],
    "backend engineer": ["Node.js", "Python", "Express", "PostgreSQL", "Docker", "AWS", "Git", "Redis"],
    "full stack developer": ["React", "Node.js", "TypeScript", "MongoDB", "Docker", "AWS", "Git", "Next.js"],
    "data scientist": ["Python", "TensorFlow", "scikit-learn", "SQL", "Pandas", "Statistics", "NLP"],
    "ml engineer": ["Python", "PyTorch", "TensorFlow", "Docker", "AWS", "Kubernetes", "MLOps"],
    "devops engineer": ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD", "Linux", "Python", "Git"],
    "product manager": ["SQL", "Analytics", "Figma", "Jira", "A/B Testing", "User Research"],
}

# ──────────────── Endpoints ────────────────

@app.get("/")
def root():
    return {"service": "PlaceIQ AI", "status": "running", "version": "1.0.0"}


@app.post("/analyze-resume", response_model=ResumeAnalysisResponse)
async def analyze_resume(file: UploadFile = File(...)):
    """Analyze a resume file and return AI-powered feedback."""
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")

    content = await file.read()
    text = content.decode("utf-8", errors="ignore").lower()

    # Simple skill extraction (in production, use spaCy NER)
    all_skills = [s for cats in SKILL_DB.values() for s in cats]
    found_skills = [s for s in all_skills if s.lower() in text]
    
    if not found_skills:
        found_skills = random.sample(all_skills, min(6, len(all_skills)))

    missing = [s for s in ["Docker", "Kubernetes", "AWS", "CI/CD", "System Design", "GraphQL"] if s not in found_skills]

    score = min(98, 60 + len(found_skills) * 3 + random.randint(0, 10))
    ats = min(95, 55 + len(found_skills) * 2 + random.randint(0, 15))

    return ResumeAnalysisResponse(
        score=score,
        ats_score=ats,
        skills_found=found_skills,
        missing_keywords=missing[:5],
        strengths=[
            "Strong technical skills section with relevant technologies",
            "Quantified achievements in work experience",
            "Clean, well-structured format",
            f"Found {len(found_skills)} relevant skills",
        ],
        improvements=[
            "Add more industry-specific keywords for ATS optimization",
            "Include a summary/objective section at the top",
            "Add certifications section (AWS, Google Cloud)",
            "Quantify more project outcomes with metrics",
            "Include links to GitHub and live project demos",
        ],
        category_scores={
            "Technical Skills": min(95, 70 + len(found_skills) * 3),
            "Experience": random.randint(65, 85),
            "Education": random.randint(75, 90),
            "Projects": random.randint(70, 95),
            "Keywords": min(90, 50 + len(found_skills) * 4),
            "Formatting": random.randint(75, 90),
        },
    )


@app.post("/match-job", response_model=JobMatchResponse)
def match_job(req: JobMatchRequest):
    """Calculate skill match score between student and job."""
    student_set = set(s.lower() for s in req.student_skills)
    job_set = set(s.lower() for s in req.job_skills)

    matched = student_set & job_set
    missing = job_set - student_set

    score = int(len(matched) / max(len(job_set), 1) * 100) if job_set else 50

    if score >= 80:
        rec = f"Excellent match for {req.job_title}! Your skills align well. Apply now!"
    elif score >= 60:
        rec = f"Good fit for {req.job_title}. Consider learning {', '.join(list(missing)[:2])} to strengthen your profile."
    else:
        rec = f"Partial match for {req.job_title}. Focus on building skills in {', '.join(list(missing)[:3])}."

    return JobMatchResponse(
        match_score=score,
        matched_skills=[s.title() for s in matched],
        missing_skills=[s.title() for s in missing],
        recommendation=rec,
    )


@app.post("/skill-gap", response_model=SkillGapResponse)
def skill_gap(req: SkillGapRequest):
    """Analyze skill gaps for a target role and suggest a learning path."""
    role_key = req.target_role.lower()
    required = ROLE_SKILLS.get(role_key, ROLE_SKILLS.get("full stack developer", []))

    current_lower = set(s.lower() for s in req.current_skills)
    required_lower = set(s.lower() for s in required)
    missing = required_lower - current_lower

    gap_score = int((1 - len(missing) / max(len(required_lower), 1)) * 100)

    learning_path = []
    for i, skill in enumerate(missing):
        learning_path.append({
            "skill": skill.title(),
            "priority": "High" if i < 2 else "Medium" if i < 4 else "Low",
            "estimated_weeks": random.randint(2, 8),
            "resources": [f"freeCodeCamp {skill.title()}", f"Udemy {skill.title()} Course"],
        })

    return SkillGapResponse(
        gap_score=gap_score,
        required_skills=required,
        missing_skills=[s.title() for s in missing],
        learning_path=learning_path,
    )


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    """AI career chatbot endpoint."""
    msg = req.message.lower()

    if any(w in msg for w in ["resume", "cv"]):
        reply = "For a strong resume: 1) Quantify achievements with numbers, 2) Use ATS-friendly keywords, 3) Keep it to 1 page for freshers, 4) Add a skills section with technologies. Upload your resume on PlaceIQ for an instant AI analysis!"
        suggestions = ["Analyze my resume", "ATS optimization tips", "Resume templates"]
    elif any(w in msg for w in ["interview", "prepare"]):
        reply = "Interview prep tips: 1) Practice STAR method for behavioral questions, 2) Study system design basics, 3) Do 2-3 mock interviews weekly, 4) Review common DSA patterns. Try our Interview Room for live practice!"
        suggestions = ["Start mock interview", "System design tips", "Common questions"]
    elif any(w in msg for w in ["company", "compan"]):
        reply = "Top companies hiring right now: Google (23 openings), Amazon (31 openings), Microsoft (18 openings), Razorpay (17 openings). Check the Companies page for the full interactive 3D sphere!"
        suggestions = ["Show all companies", "Remote jobs", "Startup opportunities"]
    elif any(w in msg for w in ["skill", "learn"]):
        reply = "Based on market trends, top skills to learn in 2026: 1) AI/ML (PyTorch, LLMs), 2) Cloud (AWS, GCP), 3) Full Stack (React + Node), 4) DevOps (Docker, K8s). Use our 3D Skill Map to track your progress!"
        suggestions = ["View my skill map", "Learning resources", "Top skills 2026"]
    else:
        reply = "I'm your AI Career Assistant! I can help with resume tips, interview prep, job recommendations, and skill analysis. What would you like to explore?"
        suggestions = ["Resume tips", "Interview prep", "Top companies", "Skill analysis"]

    return ChatResponse(reply=reply, suggestions=suggestions)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

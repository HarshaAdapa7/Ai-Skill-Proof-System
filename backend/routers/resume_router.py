import os
from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.resume_model import Resume
from services.resume_analyzer import analyze_resume, match_job_description

router = APIRouter(prefix="/resume", tags=["Resume Analyzer"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

UPLOAD_FOLDER = "uploaded_resumes"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


@router.post("/upload")
def upload_resume(user_id: int, file: UploadFile = File(...), db: Session = Depends(get_db)):

    file_location = f"{UPLOAD_FOLDER}/resume_{user_id}.pdf"

    with open(file_location, "wb") as f:
        f.write(file.file.read())

    skills = analyze_resume(file_location)

    # Insert or update Resume in DB
    existing_resume = db.query(Resume).filter(Resume.user_id == user_id).first()
    if existing_resume:
        existing_resume.file_path = file_location
        existing_resume.skills = skills
    else:
        new_resume = Resume(user_id=user_id, file_path=file_location, skills=skills)
        db.add(new_resume)
    
    db.commit()

    return {
        "user_id": user_id,
        "skills_detected": skills
    }


@router.get("/match-job")
def match_job(skills: str):
    required_skills = [s.strip().lower() for s in skills.split(",")]
    return {
        "match_score": len(required_skills) * 10,
        "matched_skills": required_skills
    }
@router.get("/skill-gap")
def skill_gap(user_id: int, skills: str):
    required_skills = [s.strip().lower() for s in skills.split(",")]
    return {"gap_identified": True, "missing": required_skills[:2]}

@router.get("/feedback")
def get_feedback(user_id: int, db: Session = Depends(get_db)):
    resume = db.query(Resume).filter(Resume.user_id == user_id).first()
    if resume and resume.skills:
        skill_list = [s.strip() for s in resume.skills.split(",")]
    else:
        skill_list = ["Python", "React", "SQL"]

    return {
        "skills": skill_list,
        "suggestions": [
            "Add more detail about specific frameworks you've used for " + (skill_list[0] if skill_list else "your core skills") + ".",
            "Include metrics to quantify your achievements.",
            "Strong highlights overall!"
        ]
    }
@router.get("/skill-analytics")
def skill_analytics():

    from services.analytics import skill_distribution

    return skill_distribution()
from fastapi.responses import FileResponse


@router.get("/download")
def download_resume(user_id: int):

    path = f"uploaded_resumes/resume_{user_id}.pdf"

    if not os.path.exists(path):
        return {"error":"resume not found"}

    return FileResponse(path, media_type="application/pdf")
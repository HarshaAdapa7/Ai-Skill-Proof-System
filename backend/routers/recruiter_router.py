from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from services.ranking_engine import get_top_candidates
from models.submission_model import Submission
from models.user_model import User
from models.problem_model import Problem

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

router = APIRouter(
    prefix="/recruiter",
    tags=["Recruiter"]
)


@router.get("/top-candidates")

def top_candidates(skills: str):

    required_skills = [
        s.strip().lower()
        for s in skills.split(",")
    ]
    return get_top_candidates(required_skills)

@router.get("/assessments")
def get_assessments(db: Session = Depends(get_db)):
    submissions = db.query(Submission).all()
    results = []
    
    for s in submissions:
        user = db.query(User).filter(User.id == s.user_id).first()
        
        # We can dynamically construct score based on result
        score = 100 if s.result == "Correct" else 40
        status = "Completed" if s.result in ["Correct", "Wrong"] else "Pending"
        
        results.append({
            "id": s.id,
            "name": f"Assessment Problem #{s.problem_id}",
            "candidate": user.name if user else f"Candidate #{s.user_id}",
            "date": "Recent",
            "status": status,
            "score": score if status == "Completed" else None
        })
        
    return results
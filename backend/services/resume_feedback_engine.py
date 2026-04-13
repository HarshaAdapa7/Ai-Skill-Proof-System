from database import SessionLocal
from models.resume_model import Resume


def resume_feedback(user_id):
    db = SessionLocal()
    try:
        resume = db.query(Resume).filter(
            Resume.user_id == user_id
        ).first()

        if not resume:
            return {"error": "resume not found"}

        score = 50
        tips = []

        if resume.skills:
            score += 20
        else:
            tips.append("Add technical skills")

        if "github" not in resume.skills.lower():
            tips.append("Add GitHub projects")

        if "project" not in resume.skills.lower():
            tips.append("Add project descriptions")

        return {
            "resume_score": score,
            "improvements": tips
        }
    finally:
        db.close()
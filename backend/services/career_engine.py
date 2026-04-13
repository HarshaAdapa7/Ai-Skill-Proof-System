from database import SessionLocal
from models.resume_model import Resume


def career_advice(user_id):
    db = SessionLocal()
    try:
        resume = db.query(Resume).filter(
            Resume.user_id == user_id
        ).first()

        if not resume:
            return {"error": "resume not found"}

        skills = resume.skills.lower().split(",")

        suggestions = []

        if "python" in skills:
            suggestions.extend(["docker","aws","system design"])

        if "react" in skills:
            suggestions.extend(["nextjs","typescript","redux"])

        if "machine learning" in skills:
            suggestions.extend(["deep learning","pytorch","mlops"])

        return {
            "current_skills": skills,
            "recommended_skills": list(set(suggestions)),
            "career_path": "AI Suggested Career Path"
        }
    finally:
        db.close()
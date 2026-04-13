from database import SessionLocal
from models.resume_model import Resume
from models.score_model import Score
from models.verification_model import Verification


def detect_resume_fraud(user_id):
    db = SessionLocal()
    try:
        resume = db.query(Resume).filter(
            Resume.user_id == user_id
        ).first()

        score = db.query(Score).filter(
            Score.user_id == user_id
        ).first()

        verification = db.query(Verification).filter(
            Verification.user_id == user_id
        ).first()

        if not resume:
            return {"error": "resume not found"}

        resume_skill_count = len(resume.skills.split(",")) if resume.skills else 0
        coding_score = score.skill_score if score else 0
        test_score = verification.score if verification else 0
        fraud_score = resume_skill_count * 10 - (coding_score + test_score)

        if fraud_score < 0:
            status = "Trusted"
        elif fraud_score < 30:
            status = "Suspicious"
        else:
            status = "Fraud Risk"

        return {
            "user_id": user_id,
            "resume_skills": resume.skills,
            "coding_score": coding_score,
            "test_score": test_score,
            "fraud_score": fraud_score,
            "status": status
        }
    finally:
        db.close()
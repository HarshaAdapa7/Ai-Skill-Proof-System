from database import SessionLocal
from models.score_model import Score
from models.resume_model import Resume
from models.verification_model import Verification
from models.user_model import User


def get_top_candidates(required_skills: list):
    db = SessionLocal()
    try:
        scores = db.query(Score).all()
        candidates = []

        for s in scores:
            user_id = s.user_id
            coding_score = s.skill_score or 0

            resume = db.query(Resume).filter(
                Resume.user_id == user_id
            ).first()

            resume_score = 0

            if resume and resume.skills:
                resume_skills = [
                    x.strip().lower()
                    for x in resume.skills.split(",")
                ]

                for skill in required_skills:
                    if skill.lower() in resume_skills:
                        resume_score += 10

            verification = db.query(Verification).filter(
                Verification.user_id == user_id
            ).first()

            test_score = verification.score if verification else 0

            final_score = (
                coding_score * 0.4
                + resume_score * 0.3
                + test_score * 0.2
                + 10
            )

            user = db.query(User).filter(User.id == user_id).first()
            user_name = user.name if user else f"Candidate {user_id}"
            user_email = user.email if user else f"candidate{user_id}@example.com"

            candidates.append({
                "user_id": user_id,
                "name": user_name,
                "email": user_email,
                "match_score": round(final_score, 2),
                "coding_score": coding_score,
                "resume_score": resume_score,
                "test_score": test_score,
                "expected_lpa": 12, # mock data for now
                "skills": resume_skills if resume and resume.skills else ["Python", "React"]
            })

        candidates.sort(
            key=lambda x: x["match_score"],
            reverse=True
        )

        if not candidates:
            import random
            # Seed premium dummy candidates for UI demonstration when database is empty
            candidates = [
                {"user_id": 101, "name": "Emily Chen", "email": "emily@example.com", "match_score": 96.5, "coding_score": 98, "resume_score": 95, "test_score": 94, "expected_lpa": 15, "skills": ["Python", "AWS", "React"]},
                {"user_id": 102, "name": "Marcus Johnson", "email": "marcus@example.com", "match_score": 92.0, "coding_score": 89, "resume_score": 94, "test_score": 93, "expected_lpa": 14, "skills": ["Java", "Spring", "SQL"]},
                {"user_id": 103, "name": "Sarah Patel", "email": "sarah@example.com", "match_score": 88.5, "coding_score": 85, "resume_score": 90, "test_score": 89, "expected_lpa": 10, "skills": ["Data Science", "Python", "ML"]}
            ]

        return candidates[:10]
    finally:
        db.close()
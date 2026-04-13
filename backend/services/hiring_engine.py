from database import SessionLocal
from models.resume_model import Resume
from models.score_model import Score


def lpa_rules(lpa):

    if lpa <= 5:
        return {
            "difficulty": "easy",
            "coding_questions": 2,
            "required_score": 40
        }

    if lpa <= 8:
        return {
            "difficulty": "medium",
            "coding_questions": 3,
            "required_score": 60
        }

    if lpa <= 12:
        return {
            "difficulty": "hard",
            "coding_questions": 4,
            "required_score": 75
        }

    return {
        "difficulty": "expert",
        "coding_questions": 5,
        "required_score": 85
    }


def recommend_candidates(skills, lpa):
    db = SessionLocal()
    try:
        rules = lpa_rules(lpa)
        required_score = rules["required_score"]
        skills = [s.strip().lower() for s in skills]

        resumes = db.query(Resume).all()
        candidates = []

        from models.user_model import User  # Import inline to avoid circular dependencies if any

        for r in resumes:
            resume_skills = r.skills.lower()
            match = sum(1 for s in skills if s in resume_skills)

            if match > 0:
                score = db.query(Score).filter(Score.user_id == r.user_id).first()
                skill_score = score.skill_score if score else 0

                if skill_score >= required_score:
                    user = db.query(User).filter(User.id == r.user_id).first()
                    # Calculate percentage match based on required skills
                    match_percent = min(int((match / len(skills)) * 100), 100) if len(skills) > 0 else 100
                    
                    candidates.append({
                        "user_id": r.user_id,
                        "name": user.name if user else "Unknown User",
                        "email": user.email if user else "unknown@example.com",
                        "skill_score": skill_score,
                        "skill_match": match,
                        "match_score": match_percent,
                        "expected_lpa": lpa,  # Setting expected lpa from requirement for now
                        "skills": [s.strip() for s in r.skills.split(",")]
                    })

        ranked = sorted(
            candidates,
            key=lambda x: x["skill_score"],
            reverse=True
        )

        return {
            "lpa": lpa,
            "difficulty": rules["difficulty"],
            "coding_questions": rules["coding_questions"],
            "required_score": required_score,
            "candidates": ranked
        }
    finally:
        db.close()
from database import SessionLocal
from models.resume_model import Resume


def generate_questions(user_id):
    db = SessionLocal()
    try:
        resume = db.query(Resume).filter(
            Resume.user_id == user_id
        ).first()

        if not resume:
            return {"error": "resume not found"}

        skills = resume.skills.lower().split(",")

        questions = []

        if "python" in skills:
            questions.append("Explain Python decorators")
            questions.append("What is list comprehension in Python?")

        if "fastapi" in skills:
            questions.append("What is dependency injection in FastAPI?")
            questions.append("Difference between FastAPI and Flask")

        if "react" in skills:
            questions.append("What are React hooks?")
            questions.append("Explain useEffect hook")

        if "sql" in skills:
            questions.append("What is indexing in SQL?")
            questions.append("Difference between JOIN and UNION")

        return {
            "skills": skills,
            "generated_questions": questions
        }
    finally:
        db.close()
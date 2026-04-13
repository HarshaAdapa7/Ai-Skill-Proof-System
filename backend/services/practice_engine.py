from database import SessionLocal
from models.practice_model import Practice


def daily_problem():
    db = SessionLocal()
    try:
        problem = db.query(Practice).first()

        if not problem:
            return {"message":"no problem found"}

        return {
            "title":problem.title,
            "difficulty":problem.difficulty,
            "description":problem.description
        }
    finally:
        db.close()
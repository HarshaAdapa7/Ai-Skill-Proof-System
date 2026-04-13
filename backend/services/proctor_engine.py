from database import SessionLocal
from models.verification_model import Verification


def assign_test(user_id, skill, difficulty):

    db = SessionLocal()

    try:

        test = Verification(
            user_id=user_id,
            skill=skill,
            difficulty=difficulty,
            status="assigned",
            score=0
        )

        db.add(test)
        db.commit()

        return {
            "message": "verification test assigned",
            "user_id": user_id,
            "skill": skill,
            "difficulty": difficulty
        }

    finally:
        db.close()
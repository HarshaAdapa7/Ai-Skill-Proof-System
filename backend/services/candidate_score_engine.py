from database import SessionLocal
from models.score_model import Score
from models.verification_model import Verification


def candidate_score(user_id):

    db = SessionLocal()
    try:
        score = db.query(Score).filter(
            Score.user_id==user_id
        ).first()

        test = db.query(Verification).filter(
            Verification.user_id==user_id
        ).first()

        coding = score.skill_score if score else 0
        verification = test.score if test else 0

        final_score = coding*0.6 + verification*0.4

        return {
            "candidate_score":final_score
        }
    finally:
        db.close()
from database import SessionLocal
from models.score_model import Score
from models.submission_model import Submission
from services.resume_analyzer import analyze_resume
import os

UPLOAD_FOLDER = "uploaded_resumes"


def calculate_skill_score(user_id):
    db = SessionLocal()
    try:
        submissions = db.query(Submission).filter(
            Submission.user_id == user_id
        ).all()

        correct = 0
        wrong = 0

        for s in submissions:
            # your submission model uses result field
            if s.result == "correct":
                correct += 1
            else:
                wrong += 1

        total = correct + wrong

        if total == 0:
            accuracy = 0
        else:
            accuracy = correct / total

        resume_path = f"{UPLOAD_FOLDER}/resume_{user_id}.pdf"

        if os.path.exists(resume_path):
            skills = analyze_resume(resume_path)
            resume_score = len(skills) * 5
        else:
            resume_score = 0

        coding_score = correct * 10

        final_score = int((coding_score * 0.6) + (resume_score * 0.4))

        score = db.query(Score).filter(Score.user_id == user_id).first()

        if score:
            score.skill_score = final_score
            score.correct_submissions = correct
            score.wrong_submissions = wrong
        else:
            new_score = Score(
                user_id=user_id,
                skill_score=final_score,
                correct_submissions=correct,
                wrong_submissions=wrong
            )
            db.add(new_score)

        db.commit()

        return {
            "user_id": user_id,
            "final_skill_score": final_score,
            "correct_submissions": correct,
            "wrong_submissions": wrong
        }
    finally:
        db.close()
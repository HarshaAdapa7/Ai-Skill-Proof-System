from database import SessionLocal
from models.user_model import User
from models.submission_model import Submission
from models.resume_model import Resume
from models.score_model import Score
from models.hiring_model import Hiring


def dashboard_stats():
    db = SessionLocal()
    try:
        total_users = db.query(User).count()
        total_submissions = db.query(Submission).count()
        resumes = db.query(Resume).all()
        skills = {}
        for r in resumes:
            if not r.skills:
                continue
            for s in r.skills.split(","):
                s = s.strip().lower()
                skills[s] = skills.get(s, 0) + 1

        scores = db.query(Score).order_by(
            Score.skill_score.desc()
        ).limit(5).all()

        top_candidates = []
        for s in scores:
            top_candidates.append({
                "user_id": s.user_id,
                "skill_score": s.skill_score
            })

        pipeline = db.query(Hiring).all()
        pipeline_status = {}
        for p in pipeline:
            status = p.status
            pipeline_status[status] = pipeline_status.get(status, 0) + 1

        return {
            "total_users": total_users,
            "total_submissions": total_submissions,
            "top_skills": skills,
            "top_candidates": top_candidates,
            "hiring_pipeline": pipeline_status
        }
    finally:
        db.close()
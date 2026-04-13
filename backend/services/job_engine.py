from database import SessionLocal
from models.job_model import Job
from services.ranking_engine import get_top_candidates


def create_job(title, description, skills, lpa):
    db = SessionLocal()
    try:
        job = Job(
            title=title,
            description=description,
            required_skills=skills,
            lpa_range=lpa
        )

        db.add(job)
        db.commit()

        return {"message": "job created"}
    finally:
        db.close()


def match_candidates(job_id):
    db = SessionLocal()
    try:
        job = db.query(Job).filter(Job.id == job_id).first()

        if not job:
            return {"error": "job not found"}

        skills = [s.strip().lower() for s in job.required_skills.split(",")]

        candidates = get_top_candidates(skills)

        return {
            "job_title": job.title,
            "lpa_range": job.lpa_range,
            "recommended_candidates": candidates
        }
    finally:
        db.close()


# NEW FEATURE
# LPA based candidate recommendation

def candidates_by_lpa(skills, lpa):

    skills = [s.strip().lower() for s in skills.split(",")]

    candidates = get_top_candidates(skills)

    filtered = []

    for c in candidates:

        score = c["final_score"]

        if lpa == "3-6" and score >= 20:
            filtered.append(c)

        elif lpa == "6-10" and score >= 35:
            filtered.append(c)

        elif lpa == "10-15" and score >= 50:
            filtered.append(c)

        elif lpa == "15+" and score >= 70:
            filtered.append(c)

    return {
        "lpa_range": lpa,
        "recommended_candidates": filtered
    }
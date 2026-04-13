from database import SessionLocal
from models.hiring_model import Hiring


def update_status(user_id, job_role, status):
    db = SessionLocal()
    try:
        candidate = db.query(Hiring).filter(
            Hiring.user_id == user_id
        ).first()

        if candidate:
            candidate.status = status
        else:
            candidate = Hiring(
                user_id=user_id,
                job_role=job_role,
                status=status
            )
            db.add(candidate)

        db.commit()

        return {
            "user_id": user_id,
            "job_role": job_role,
            "status": status
        }
    finally:
        db.close()
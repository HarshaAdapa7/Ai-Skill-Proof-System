from fastapi import APIRouter
from database import SessionLocal
from models.hiring_model import Hiring
from services.hiring_pipeline_engine import update_status

router = APIRouter(
    prefix="/pipeline",
    tags=["Hiring Pipeline"]
)


@router.post("/update")

def update(user_id: int, job_role: str, status: str):

    return update_status(user_id, job_role, status)


@router.get("/status")

def get_status(user_id: int):

    db = SessionLocal()

    result = db.query(Hiring).filter(
        Hiring.user_id == user_id
    ).first()

    return result


@router.get("/all")

def all_candidates():

    db = SessionLocal()

    results = db.query(Hiring).all()

    return results
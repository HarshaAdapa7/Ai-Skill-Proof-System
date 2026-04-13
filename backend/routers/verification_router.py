from fastapi import APIRouter, HTTPException
from database import SessionLocal
from models.verification_model import Verification
from services.proctor_engine import assign_test

router = APIRouter(
    prefix="/verification",
    tags=["Verification"]
)


# Recruiter sends verification test
@router.post("/send")
def send_test(user_id: int, skill: str, difficulty: str):

    result = assign_test(user_id, skill, difficulty)

    return result


# Candidate checks assigned tests
@router.get("/candidate")
def candidate_tests(user_id: int):

    db = SessionLocal()

    tests = db.query(Verification).filter(
        Verification.user_id == user_id
    ).all()

    return tests


# Candidate submits test
@router.post("/submit")
def submit_test(user_id: int, score: int):

    db = SessionLocal()

    test = db.query(Verification).filter(
        Verification.user_id == user_id
    ).first()

    if not test:
        raise HTTPException(
            status_code=404,
            detail="Verification test not found"
        )

    test.status = "completed"
    test.score = score

    db.commit()

    return {
        "message": "test submitted",
        "user_id": user_id,
        "score": score
    }


# Recruiter view all verification results
@router.get("/results")
def results():

    db = SessionLocal()

    tests = db.query(Verification).all()

    return tests
from fastapi import APIRouter
from services.fraud_detection_engine import detect_resume_fraud

router = APIRouter(
    prefix="/fraud",
    tags=["Fraud Detection"]
)


@router.get("/check")

def check_candidate(user_id: int):

    return detect_resume_fraud(user_id)
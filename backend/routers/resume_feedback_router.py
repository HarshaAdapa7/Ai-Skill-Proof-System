from fastapi import APIRouter
from services.resume_feedback_engine import resume_feedback

router = APIRouter(
    prefix="/resume",
    tags=["Resume Feedback"]
)


@router.get("/feedback")

def feedback(user_id: int):

    return resume_feedback(user_id)
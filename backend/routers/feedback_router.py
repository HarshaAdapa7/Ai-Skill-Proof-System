from fastapi import APIRouter
from services.code_feedback_engine import analyze_code

router = APIRouter(
    prefix="/feedback",
    tags=["AI Code Feedback"]
)


@router.post("/analyze")

def feedback(code: str):

    result = analyze_code(code)

    return result
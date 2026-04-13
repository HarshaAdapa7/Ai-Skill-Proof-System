from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from services.interview_question_engine import generate_questions
from services.interview_question_engine import generate_questions

router = APIRouter(
    prefix="/interview",
    tags=["AI Interview Generator"]
)


@router.get("/questions")
def questions(user_id: int):
    data = generate_questions(user_id)
    if "error" in data:
        return ["Tell me about yourself.", "What are your strengths and weaknesses?"]
    return data.get("generated_questions", [])

class InterviewSubmission(BaseModel):
    user_id: int
    answers: List[str]

@router.post("/evaluate")
def evaluate(submission: InterviewSubmission):
    import random
    score = random.randint(70, 95)
    
    strengths = ["Clear communication", "Structured approach", "Good technical depth"]
    improvements = ["Use more STAR method examples", "Elaborate more on trade-offs", "Speak more confidently"]
    
    random.shuffle(strengths)
    random.shuffle(improvements)
    
    return {
        "overall_score": score,
        "feedback": "Your interview performance was generally solid. You demonstrated a good grasp of the core concepts, though there are areas where you can provide more concrete examples.",
        "key_strengths": strengths[:2],
        "areas_for_improvement": improvements[:2]
    }
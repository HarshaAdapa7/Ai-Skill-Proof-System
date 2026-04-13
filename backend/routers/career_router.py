from fastapi import APIRouter
from services.career_engine import career_advice

router = APIRouter(
    prefix="/career",
    tags=["Career Advisor"]
)


@router.get("/advice")

def advice(user_id: int):

    return career_advice(user_id)
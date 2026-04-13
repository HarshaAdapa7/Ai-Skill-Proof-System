from fastapi import APIRouter
from services.practice_engine import daily_problem

router = APIRouter(
    prefix="/practice",
    tags=["Daily Practice"]
)


@router.get("/daily")

def get_problem():

    return daily_problem()
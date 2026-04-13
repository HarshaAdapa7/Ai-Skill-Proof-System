from fastapi import APIRouter
from services.dashboard_engine import dashboard_stats

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")

def stats():

    return dashboard_stats()
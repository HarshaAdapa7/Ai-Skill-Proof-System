from fastapi import APIRouter
from services.job_engine import create_job, match_candidates, candidates_by_lpa

router = APIRouter(
    prefix="/jobs",
    tags=["Recruiter Jobs"]
)


@router.post("/create")
def post_job(title: str, description: str, skills: str, lpa: str):

    return create_job(title, description, skills, lpa)


@router.get("/match")
def find_candidates(job_id: int):

    return match_candidates(job_id)


# NEW API
@router.get("/lpa-recommendation")
def recommend_by_lpa(skills: str, lpa: str):

    return candidates_by_lpa(skills, lpa)
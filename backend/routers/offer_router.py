from fastapi import APIRouter
from services.offer_engine import send_offer

router = APIRouter(
    prefix="/offer",
    tags=["Recruiter Offer"]
)


@router.post("/send")

def offer(user_id:int,message:str):

    return send_offer(user_id,message)
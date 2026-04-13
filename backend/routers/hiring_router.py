from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
from models.user_model import User
from models.offer_model import Offer
from services.hiring_engine import recommend_candidates

router = APIRouter(
    prefix="/hiring",
    tags=["Hiring"]
)


@router.get("/recommend")

def recommend(skills: str, lpa: int):

    skill_list = skills.split(",")

    result = recommend_candidates(skill_list, lpa)

    return result

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

from pydantic import BaseModel
class OfferModel(BaseModel):
    email: str
    message: str

@router.post("/offer/send")
def send_offer(offer: OfferModel, db: Session = Depends(get_db)):
    
    user = db.query(User).filter(User.email == offer.email).first()
    if not user:
        raise HTTPException(status_code=404, detail="Candidate not found")
        
    new_offer = Offer(user_id=user.id, message=offer.message)
    db.add(new_offer)
    db.commit()

    return {"message": f"Offer sent securely to {offer.email}"}
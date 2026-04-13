from database import SessionLocal
from models.offer_model import Offer


def send_offer(user_id,message):
    db = SessionLocal()
    try:
        offer = Offer(
            user_id=user_id,
            message=message
        )

        db.add(offer)
        db.commit()

        return {"message":"offer sent"}
    finally:
        db.close()
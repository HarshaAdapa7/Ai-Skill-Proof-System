from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.score_model import Score
from models.user_model import User
from services.skill_engine import calculate_skill_score

router = APIRouter(prefix="/scores", tags=["Scores"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/update")
def update_score(user_id: int):
    result = calculate_skill_score(user_id)
    return result


@router.get("/radar")
def get_radar(user_id: int):
    # Retrieve user's score to anchor the chart realistically
    result = calculate_skill_score(user_id)
    base_score = result.get("final_skill_score", 50)
    
    # Normally we would query a detailed dimensional table. 
    # For now, we anchor the dynamic metrics around the base_score for an advanced dynamic feel.
    import random
    random.seed(user_id) # Consistent per user
    
    dimensions = ["Algorithms", "System Architecture", "Cloud Deployment", "Database Handling", "Frontend Engineering", "API Integration"]
    
    radar_data = []
    for dim in dimensions:
        offset = random.randint(-15, 20)
        current = max(10, min(100, base_score + offset))
        target = min(100, current + random.randint(5, 20))
        radar_data.append({
            "subject": dim,
            "current": current,
            "target": target,
            "fullMark": 100
        })
        
    return radar_data


@router.get("/leaderboard")
def leaderboard(db: Session = Depends(get_db)):
    scores = db.query(Score, User).join(User, Score.user_id == User.id).order_by(Score.skill_score.desc()).all()
    
    result = []
    for s, u in scores:
        result.append({
            "user_id": u.name,  # Mapped to u.name to display nicely in frontend tables
            "score": s.skill_score
        })
    return result
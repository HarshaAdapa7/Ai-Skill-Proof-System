from database import SessionLocal
from models.resume_model import Resume

def skill_distribution():
    db = SessionLocal()
    try:
        skill_counts = {}
        resumes = db.query(Resume).filter(Resume.skills != None).all()
        
        for r in resumes:
            if not r.skills:
                continue
            skills = [s.strip().lower() for s in r.skills.split(",")]
            for s in skills:
                if s:
                    skill_counts[s] = skill_counts.get(s, 0) + 1
                    
        return skill_counts
    finally:
        db.close()
from sqlalchemy import Column, Integer, ForeignKey
from database import Base

class Score(Base):
    __tablename__ = "scores"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    correct_submissions = Column(Integer, default=0)
    wrong_submissions = Column(Integer, default=0)
    skill_score = Column(Integer, default=0)
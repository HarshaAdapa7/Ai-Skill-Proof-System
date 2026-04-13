from sqlalchemy import Column,Integer,String
from database import Base

class Verification(Base):

    __tablename__ = "verification_tests"

    id = Column(Integer, primary_key=True)

    user_id = Column(Integer)

    skill = Column(String)

    difficulty = Column(String)

    status = Column(String)

    score = Column(Integer)
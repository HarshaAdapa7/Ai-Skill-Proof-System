from sqlalchemy import Column, Integer, String, Text
from database import Base

class Problem(Base):
    __tablename__ = "problems"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(Text)
    difficulty = Column(String)
    expected_output = Column(String)
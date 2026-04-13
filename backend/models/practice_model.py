from sqlalchemy import Column,Integer,String
from database import Base


class Practice(Base):

    __tablename__ = "practice"

    id = Column(Integer,primary_key=True)

    title = Column(String)

    difficulty = Column(String)

    description = Column(String)
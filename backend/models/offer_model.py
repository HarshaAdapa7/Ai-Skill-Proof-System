from sqlalchemy import Column,Integer,String
from database import Base


class Offer(Base):

    __tablename__ = "offers"

    id = Column(Integer,primary_key=True)

    user_id = Column(Integer)

    message = Column(String)
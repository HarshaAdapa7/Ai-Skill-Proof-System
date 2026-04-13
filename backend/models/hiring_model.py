from sqlalchemy import Column, Integer, String
from database import Base


class Hiring(Base):

    __tablename__ = "hiring_pipeline"

    id = Column(Integer, primary_key=True)

    user_id = Column(Integer)

    job_role = Column(String)

    status = Column(String)
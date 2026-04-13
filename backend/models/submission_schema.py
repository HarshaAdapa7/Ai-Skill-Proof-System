from pydantic import BaseModel

class SubmissionCreate(BaseModel):
    user_id: int
    problem_id: int
    code: str


class SubmissionResponse(BaseModel):
    id: int
    user_id: int
    problem_id: int
    submitted_output: str
    result: str

    class Config:
        from_attributes = True
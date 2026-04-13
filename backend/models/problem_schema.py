from pydantic import BaseModel

class ProblemCreate(BaseModel):
    title: str
    description: str
    difficulty: str
    expected_output: str


class ProblemResponse(BaseModel):
    id: int
    title: str
    description: str
    difficulty: str
    expected_output: str

    class Config:
        from_attributes = True
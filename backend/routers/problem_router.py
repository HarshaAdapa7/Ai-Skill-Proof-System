from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.problem_model import Problem
from models.problem_schema import ProblemCreate

router = APIRouter(prefix="/problems", tags=["Problems"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/create")
def create_problem(problem: ProblemCreate, db: Session = Depends(get_db)):

    new_problem = Problem(
        title=problem.title,
        description=problem.description,
        difficulty=problem.difficulty,
        expected_output=problem.expected_output
    )

    db.add(new_problem)
    db.commit()
    db.refresh(new_problem)

    return {"message": "Problem created successfully"}


@router.get("/")
def get_problems(db: Session = Depends(get_db)):

    problems = db.query(Problem).all()
    
    if not problems:
        # Seed premium dummy problems immediately so the UI is richly populated
        p1 = Problem(title="Two Sum (Optimal)", description="Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou must write an algorithm with O(n) runtime complexity.\n\nExample:\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]", difficulty="Medium", expected_output="[0,1]")
        p2 = Problem(title="Merge K Sorted Lists", description="You are given an array of k linked-lists lists, each linked-list is sorted in ascending order.\n\nMerge all the linked-lists into one sorted linked-list and return it.\n\nExample:\nInput: lists = [[1,4,5],[1,3,4],[2,6]]\nOutput: [1,1,2,3,4,4,5,6]", difficulty="Hard", expected_output="[1,1,2,3,4,4,5,6]")
        db.add(p1)
        db.add(p2)
        db.commit()
        db.refresh(p1)
        db.refresh(p2)
        problems = [p1, p2]

    return problems
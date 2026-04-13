from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from models.submission_model import Submission
from models.submission_schema import SubmissionCreate
from models.problem_model import Problem

router = APIRouter(prefix="/submissions", tags=["Submissions"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


import subprocess

@router.post("/submit")
def submit_solution(data: SubmissionCreate, db: Session = Depends(get_db)):

    problem = db.query(Problem).filter(Problem.id == data.problem_id).first()

    if not problem:
        return {"message": "Problem not found"}

    try:
        process = subprocess.run(
            ["python", "-c", data.code],
            capture_output=True,
            text=True,
            timeout=5
        )
        
        stdout_output = process.stdout.strip()
        stderr_output = process.stderr.strip()
        
        if process.returncode != 0:
            result = "Error"
            submitted_output = stderr_output or "Compilation Error"
        else:
            submitted_output = stdout_output
            if submitted_output.replace(" ", "") == problem.expected_output.strip().replace(" ", ""):
                result = "Correct"
            else:
                result = "Wrong"
                
    except subprocess.TimeoutExpired:
        result = "Error"
        submitted_output = "Execution timed out"
    except Exception as e:
        result = "Error"
        submitted_output = str(e)

    new_submission = Submission(
        user_id=data.user_id,
        problem_id=data.problem_id,
        submitted_output=submitted_output,
        result=result
    )

    db.add(new_submission)
    db.commit()
    db.refresh(new_submission)

    return {
        "message": submitted_output if result == "Error" else "Submission evaluated",
        "result": result
    }


@router.get("/")
def get_submissions(db: Session = Depends(get_db)):
    return db.query(Submission).all()
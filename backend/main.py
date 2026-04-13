from fastapi import FastAPI
from database import engine, Base

# Routers
from routers.user_router import router as user_router
from routers.problem_router import router as problem_router
from routers.submission_router import router as submission_router
from routers.score_router import router as score_router
from routers.resume_router import router as resume_router
from routers.verification_router import router as verification_router
from routers.hiring_router import router as hiring_router
from routers.hiring_pipeline_router import router as pipeline_router
from routers.feedback_router import router as feedback_router
from routers.dashboard_router import router as dashboard_router
from routers.recruiter_router import router as recruiter_router
from routers.job_router import router as job_router
from routers.fraud_router import router as fraud_router
from routers.career_router import router as career_router
from routers.interview_question_router import router as interview_question_router
# Models (important for table creation)
from models.user_model import User
from models.problem_model import Problem
from models.submission_model import Submission
from models.score_model import Score
from models.resume_model import Resume
from models.verification_model import Verification
from models.hiring_model import Hiring
from models.job_model import Job
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AI Skill Proof System API")

# CORS middleware (allow frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
Base.metadata.create_all(bind=engine)

# Register routers
app.include_router(user_router)
app.include_router(problem_router)
app.include_router(submission_router)
app.include_router(score_router)
app.include_router(resume_router)
app.include_router(verification_router)
app.include_router(hiring_router)
app.include_router(pipeline_router)
app.include_router(feedback_router)
app.include_router(dashboard_router)
app.include_router(recruiter_router)
app.include_router(job_router)
app.include_router(fraud_router)
app.include_router(career_router)
app.include_router(interview_question_router)


@app.get("/")
def home():
    return {"message": "AI Skill Proof System Backend Running"}
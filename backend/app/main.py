from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db.database import Base, engine
from app.routers import (
    auth,
    profile,
    companies,
    practice_questions,
    opportunities,
    applications,
    mock_tests,
    planner,
    dashboard,
    roadmap,
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(profile.router)
app.include_router(companies.router)
app.include_router(practice_questions.router)
app.include_router(opportunities.router)
app.include_router(applications.router)
app.include_router(mock_tests.router)
app.include_router(planner.router)
app.include_router(dashboard.router)
app.include_router(roadmap.router)


@app.get("/")
def read_root():
    return {"message": f"{settings.app_name} API is running"}


@app.get("/health")
def health_check():
    return {"status": "ok"}
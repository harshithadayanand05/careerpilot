from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

from app.core.config import settings

engine = create_engine(
    settings.database_url,
    connect_args={"check_same_thread": False},
    echo=False,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    """Gives each API request its own database session, then closes it."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


from app.models.user import User  # noqa: E402, F401
from app.models.student_profile import StudentProfile  # noqa: E402, F401
from app.models.company import Company  # noqa: E402, F401
from app.models.opportunity import Opportunity  # noqa: E402, F401
from app.models.application import Application  # noqa: E402, F401
from app.models.user import User  # noqa: E402, F401
from app.models.student_profile import StudentProfile  # noqa: E402, F401
from app.models.company import Company  # noqa: E402, F401
from app.models.opportunity import Opportunity  # noqa: E402, F401
from app.models.application import Application  # noqa: E402, F401
from app.models.practice_question import PracticeQuestion  # noqa: E402, F401
from app.models.mock_test import MockTest, MockTestQuestion, MockTestAttempt  # noqa: E402, F401
from app.models.mock_test import MockTest, MockTestQuestion, MockTestAttempt  # noqa: E402, F401
from app.models.planner_task import PlannerTask  # noqa: E402, F401
from app.models.roadmap import RoadmapTopic, RoadmapProgress  # noqa: E402, F401
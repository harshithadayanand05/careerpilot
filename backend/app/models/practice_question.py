from datetime import datetime, timezone

from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.db.database import Base


class PracticeQuestion(Base):
    __tablename__ = "practice_questions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    title = Column(String, nullable=False)
    topic = Column(String, nullable=True)          # e.g. Arrays, Trees, DP
    difficulty = Column(String, nullable=True)      # Easy / Medium / Hard
    source_url = Column(String, nullable=True)       # link to the problem
    is_completed = Column(String, default="no")      # "yes" / "no"

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", backref="practice_questions")
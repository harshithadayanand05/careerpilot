from datetime import date as date_type, datetime, timezone

from sqlalchemy import Column, Integer, String, Date, DateTime, Boolean, ForeignKey
from sqlalchemy.orm import relationship

from app.db.database import Base


class PlannerTask(Base):
    __tablename__ = "planner_tasks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    title = Column(String, nullable=False)
    category = Column(String, default="General")  # Placement / Revision / Aptitude / General

    # "manual" = you tick it yourself. "linked" = auto-checked from real data.
    task_type = Column(String, default="manual")

    # Only used when task_type == "linked": "dsa_solved" or "mock_test_taken"
    linked_metric = Column(String, nullable=True)
    target_count = Column(Integer, nullable=True)

    task_date = Column(Date, default=lambda: date_type.today(), nullable=False)
    is_done = Column(Boolean, default=False)  # used only for manual tasks

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", backref="planner_tasks")
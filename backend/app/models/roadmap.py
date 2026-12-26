from datetime import datetime, timezone

from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship

from app.db.database import Base


class RoadmapTopic(Base):
    __tablename__ = "roadmap_topics"

    id = Column(Integer, primary_key=True, index=True)
    day_number = Column(Integer, nullable=False, unique=True)
    subject = Column(String, nullable=False)
    title = Column(String, nullable=False)
    task_description = Column(Text, nullable=False)

    resources_english = Column(Text, nullable=True)
    resources_kannada = Column(Text, nullable=True)


class RoadmapProgress(Base):
    __tablename__ = "roadmap_progress"
    __table_args__ = (
        UniqueConstraint("user_id", "topic_id", name="uq_user_topic"),
    )

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    topic_id = Column(Integer, ForeignKey("roadmap_topics.id"), nullable=False)

    is_completed = Column(String, default="no")
    completed_at = Column(DateTime, nullable=True)

    user = relationship("User", backref="roadmap_progress")
    topic = relationship("RoadmapTopic")
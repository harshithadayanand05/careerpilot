from datetime import datetime, timezone

from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Float
from sqlalchemy.orm import relationship

from app.db.database import Base


class MockTest(Base):
    __tablename__ = "mock_tests"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    subject = Column(String, nullable=False)  # e.g. Aptitude, Logical Reasoning, DSA
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    questions = relationship("MockTestQuestion", back_populates="test", cascade="all, delete-orphan")


class MockTestQuestion(Base):
    __tablename__ = "mock_test_questions"

    id = Column(Integer, primary_key=True, index=True)
    test_id = Column(Integer, ForeignKey("mock_tests.id"), nullable=False)

    question_text = Column(String, nullable=False)
    option_a = Column(String, nullable=False)
    option_b = Column(String, nullable=False)
    option_c = Column(String, nullable=False)
    option_d = Column(String, nullable=False)
    correct_option = Column(String, nullable=False)  # "a" / "b" / "c" / "d"

    test = relationship("MockTest", back_populates="questions")


class MockTestAttempt(Base):
    __tablename__ = "mock_test_attempts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    test_id = Column(Integer, ForeignKey("mock_tests.id"), nullable=False)

    total_questions = Column(Integer, nullable=False)
    correct_answers = Column(Integer, nullable=False)
    score_percent = Column(Float, nullable=False)
    time_taken_seconds = Column(Integer, nullable=True)

    completed_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    user = relationship("User", backref="mock_test_attempts")
    test = relationship("MockTest")
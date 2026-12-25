from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel


class MockTestSummary(BaseModel):
    id: int
    title: str
    subject: str
    question_count: int

    class Config:
        from_attributes = True


class QuestionForAttempt(BaseModel):
    id: int
    question_text: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str
    # Note: correct_option is intentionally left out here, so the frontend
    # never receives the answer while you're taking the test.

    class Config:
        from_attributes = True


class MockTestDetail(BaseModel):
    id: int
    title: str
    subject: str
    questions: List[QuestionForAttempt]

    class Config:
        from_attributes = True


class AnswerSubmission(BaseModel):
    question_id: int
    selected_option: str  # "a" / "b" / "c" / "d"


class AttemptSubmit(BaseModel):
    answers: List[AnswerSubmission]
    time_taken_seconds: Optional[int] = None


class AttemptResult(BaseModel):
    id: int
    test_id: int
    total_questions: int
    correct_answers: int
    score_percent: float
    time_taken_seconds: Optional[int] = None
    completed_at: datetime

    class Config:
        from_attributes = True
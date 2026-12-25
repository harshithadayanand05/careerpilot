from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class PracticeQuestionCreate(BaseModel):
    title: str
    topic: Optional[str] = None
    difficulty: Optional[str] = None
    source_url: Optional[str] = None


class PracticeQuestionOut(BaseModel):
    id: int
    title: str
    topic: Optional[str] = None
    difficulty: Optional[str] = None
    source_url: Optional[str] = None
    is_completed: str
    completed_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class PracticeQuestionUpdate(BaseModel):
    is_completed: str
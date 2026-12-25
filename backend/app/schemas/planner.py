from datetime import date
from typing import Optional

from pydantic import BaseModel


class PlannerTaskCreate(BaseModel):
    title: str
    category: str = "General"
    task_type: str = "manual"  # "manual" or "linked"
    linked_metric: Optional[str] = None  # "dsa_solved" or "mock_test_taken"
    target_count: Optional[int] = None


class PlannerTaskOut(BaseModel):
    id: int
    title: str
    category: str
    task_type: str
    linked_metric: Optional[str] = None
    target_count: Optional[int] = None
    task_date: date
    is_done: bool  # computed for linked tasks, stored for manual tasks

    class Config:
        from_attributes = True


class StreakOut(BaseModel):
    current_streak: int
    longest_streak: int
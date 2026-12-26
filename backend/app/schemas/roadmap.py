from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel


class RoadmapTopicOut(BaseModel):
    id: int
    day_number: int
    subject: str
    title: str
    task_description: str
    resources: str

    class Config:
        from_attributes = True


class CurrentRoadmapOut(BaseModel):
    topic: Optional[RoadmapTopicOut] = None
    days_completed: int
    total_days: int
    days_behind_schedule: int
    is_roadmap_finished: bool


class RoadmapHistoryItem(BaseModel):
    day_number: int
    title: str
    is_completed: bool
    completed_at: Optional[datetime] = None
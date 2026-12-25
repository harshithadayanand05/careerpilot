from typing import List, Optional

from pydantic import BaseModel


class RecentActivity(BaseModel):
    label: str
    detail: str


class DashboardSummary(BaseModel):
    placement_progress_percent: float
    dsa_solved_count: int
    dsa_total_count: int
    mock_tests_taken: int
    average_mock_score: Optional[float] = None
    applications_count: int
    current_streak: int
    longest_streak: int
    recent_activity: List[RecentActivity]
    
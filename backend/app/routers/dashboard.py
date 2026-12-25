from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User
from app.models.practice_question import PracticeQuestion
from app.models.mock_test import MockTestAttempt
from app.models.application import Application
from app.schemas.dashboard import DashboardSummary, RecentActivity
from app.core.deps import get_current_user
from app.routers.planner import get_streak as _unused  # ensures planner logic loads first (not used directly)

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
def get_summary(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    all_questions = (
        db.query(PracticeQuestion).filter(PracticeQuestion.user_id == current_user.id).all()
    )
    dsa_total = len(all_questions)
    dsa_solved = len([q for q in all_questions if q.is_completed == "yes"])
    placement_progress = round((dsa_solved / dsa_total) * 100, 1) if dsa_total > 0 else 0.0

    attempts = (
        db.query(MockTestAttempt).filter(MockTestAttempt.user_id == current_user.id).all()
    )
    mock_tests_taken = len(attempts)
    average_mock_score = (
        round(sum(a.score_percent for a in attempts) / len(attempts), 1) if attempts else None
    )

    applications_count = (
        db.query(Application).filter(Application.user_id == current_user.id).count()
    )

    # Reuse the same streak logic as the planner, by importing its helper functions directly.
    from app.routers.planner import day_fully_done
    from datetime import date as date_type, timedelta

    today = date_type.today()
    current_streak = 0
    check_date = today if day_fully_done(db, current_user.id, today) else today - timedelta(days=1)
    while day_fully_done(db, current_user.id, check_date):
        current_streak += 1
        check_date -= timedelta(days=1)

    from app.models.planner_task import PlannerTask
    all_dates = sorted({
        t.task_date for t in db.query(PlannerTask).filter(PlannerTask.user_id == current_user.id).all()
    })
    longest_streak = 0
    run = 0
    prev_date = None
    for d in all_dates:
        if day_fully_done(db, current_user.id, d):
            run = run + 1 if prev_date and (d - prev_date).days == 1 else 1
            longest_streak = max(longest_streak, run)
        else:
            run = 0
        prev_date = d

    # Build a short "recent activity" feed from the most recent items across tables.
    recent = []
    recent_questions = sorted(
        [q for q in all_questions if q.is_completed == "yes" and q.completed_at],
        key=lambda q: q.completed_at,
        reverse=True,
    )[:3]
    for q in recent_questions:
        recent.append(RecentActivity(label="Solved a problem", detail=q.title))

    recent_attempts = sorted(attempts, key=lambda a: a.completed_at, reverse=True)[:2]
    for a in recent_attempts:
        recent.append(RecentActivity(label="Took a mock test", detail=f"Scored {a.score_percent}%"))

    return DashboardSummary(
        placement_progress_percent=placement_progress,
        dsa_solved_count=dsa_solved,
        dsa_total_count=dsa_total,
        mock_tests_taken=mock_tests_taken,
        average_mock_score=average_mock_score,
        applications_count=applications_count,
        current_streak=current_streak,
        longest_streak=longest_streak,
        recent_activity=recent[:5],
    )

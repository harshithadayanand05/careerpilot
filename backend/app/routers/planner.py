from datetime import date as date_type, timedelta
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User
from app.models.planner_task import PlannerTask
from app.models.practice_question import PracticeQuestion
from app.models.mock_test import MockTestAttempt
from app.schemas.planner import PlannerTaskCreate, PlannerTaskOut, StreakOut
from app.core.deps import get_current_user

router = APIRouter(prefix="/planner", tags=["planner"])

DEFAULT_TASKS = [
    {"title": "Solve 2 DSA problems", "category": "Placement", "task_type": "linked",
     "linked_metric": "dsa_solved", "target_count": 2},
    {"title": "Revise 1 subject", "category": "Revision", "task_type": "manual"},
    {"title": "Aptitude: 15 questions", "category": "Aptitude", "task_type": "manual"},
    {"title": "Take 1 mock test", "category": "Placement", "task_type": "linked",
     "linked_metric": "mock_test_taken", "target_count": 1},
]


def count_metric_for_date(db: Session, user_id: int, metric: str, on_date: date_type) -> int:
    """Counts progress for one specific date for a linked metric."""
    start = date_type(on_date.year, on_date.month, on_date.day)
    end = start + timedelta(days=1)

    if metric == "dsa_solved":
        return (
            db.query(PracticeQuestion)
            .filter(
                PracticeQuestion.user_id == user_id,
                PracticeQuestion.completed_at >= start,
                PracticeQuestion.completed_at < end,
            )
            .count()
        )
    if metric == "mock_test_taken":
        return (
            db.query(MockTestAttempt)
            .filter(
                MockTestAttempt.user_id == user_id,
                MockTestAttempt.completed_at >= start,
                MockTestAttempt.completed_at < end,
            )
            .count()
        )
    return 0


def ensure_tasks_for_date(db: Session, user_id: int, on_date: date_type) -> List[PlannerTask]:
    """Creates the default tasks for a date if none exist yet, then returns all tasks for that date."""
    tasks = (
        db.query(PlannerTask)
        .filter(PlannerTask.user_id == user_id, PlannerTask.task_date == on_date)
        .all()
    )
    if not tasks:
        for template in DEFAULT_TASKS:
            task = PlannerTask(user_id=user_id, task_date=on_date, **template)
            db.add(task)
        db.commit()
        tasks = (
            db.query(PlannerTask)
            .filter(PlannerTask.user_id == user_id, PlannerTask.task_date == on_date)
            .all()
        )
    return tasks


def task_is_done(db: Session, task: PlannerTask) -> bool:
    if task.task_type == "linked":
        actual = count_metric_for_date(db, task.user_id, task.linked_metric, task.task_date)
        return actual >= (task.target_count or 1)
    return task.is_done


def day_fully_done(db: Session, user_id: int, on_date: date_type) -> bool:
    tasks = (
        db.query(PlannerTask)
        .filter(PlannerTask.user_id == user_id, PlannerTask.task_date == on_date)
        .all()
    )
    if not tasks:
        return False
    return all(task_is_done(db, t) for t in tasks)


@router.get("/today", response_model=List[PlannerTaskOut])
def get_today(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    today = date_type.today()
    tasks = ensure_tasks_for_date(db, current_user.id, today)
    return [
        PlannerTaskOut(
            id=t.id, title=t.title, category=t.category, task_type=t.task_type,
            linked_metric=t.linked_metric, target_count=t.target_count,
            task_date=t.task_date, is_done=task_is_done(db, t),
        )
        for t in tasks
    ]


@router.post("/tasks", response_model=PlannerTaskOut, status_code=status.HTTP_201_CREATED)
def add_task(
    data: PlannerTaskCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    task = PlannerTask(**data.model_dump(), user_id=current_user.id, task_date=date_type.today())
    db.add(task)
    db.commit()
    db.refresh(task)
    return PlannerTaskOut(
        id=task.id, title=task.title, category=task.category, task_type=task.task_type,
        linked_metric=task.linked_metric, target_count=task.target_count,
        task_date=task.task_date, is_done=task_is_done(db, task),
    )


@router.put("/tasks/{task_id}/toggle", response_model=PlannerTaskOut)
def toggle_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    task = (
        db.query(PlannerTask)
        .filter(PlannerTask.id == task_id, PlannerTask.user_id == current_user.id)
        .first()
    )
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    if task.task_type == "linked":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Linked tasks complete automatically and can't be toggled by hand.",
        )

    task.is_done = not task.is_done
    db.commit()
    db.refresh(task)
    return PlannerTaskOut(
        id=task.id, title=task.title, category=task.category, task_type=task.task_type,
        linked_metric=task.linked_metric, target_count=task.target_count,
        task_date=task.task_date, is_done=task_is_done(db, task),
    )


@router.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    task_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    task = (
        db.query(PlannerTask)
        .filter(PlannerTask.id == task_id, PlannerTask.user_id == current_user.id)
        .first()
    )
    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    db.delete(task)
    db.commit()


@router.get("/streak", response_model=StreakOut)
def get_streak(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    today = date_type.today()

    # Current streak: walk backwards from today (or yesterday if today isn't done yet).
    current_streak = 0
    check_date = today if day_fully_done(db, current_user.id, today) else today - timedelta(days=1)
    while day_fully_done(db, current_user.id, check_date):
        current_streak += 1
        check_date -= timedelta(days=1)

    # Longest streak: look across every date that has any tasks at all.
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

    return StreakOut(current_streak=current_streak, longest_streak=longest_streak)
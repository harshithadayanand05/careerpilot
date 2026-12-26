from datetime import datetime, timezone
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User
from app.models.student_profile import StudentProfile
from app.models.roadmap import RoadmapTopic, RoadmapProgress
from app.schemas.roadmap import RoadmapTopicOut, CurrentRoadmapOut, RoadmapHistoryItem
from app.core.deps import get_current_user

router = APIRouter(prefix="/roadmap", tags=["roadmap"])


def resolve_resources(topic: RoadmapTopic, preferred_language: str) -> str:
    if preferred_language == "kannada" and topic.resources_kannada:
        return topic.resources_kannada
    return topic.resources_english or "No resources listed yet."


def get_user_language(db: Session, user_id: int) -> str:
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user_id).first()
    return profile.preferred_language if profile and profile.preferred_language else "english"


def _build_current_response(db: Session, current_user: User) -> CurrentRoadmapOut:
    all_topics = db.query(RoadmapTopic).order_by(RoadmapTopic.day_number).all()
    total_days = len(all_topics)

    completed_topic_ids = {
        p.topic_id
        for p in db.query(RoadmapProgress)
        .filter(RoadmapProgress.user_id == current_user.id, RoadmapProgress.is_completed == "yes")
        .all()
    }
    days_completed = len(completed_topic_ids)

    current = next((t for t in all_topics if t.id not in completed_topic_ids), None)

    first_progress = (
        db.query(RoadmapProgress)
        .filter(RoadmapProgress.user_id == current_user.id)
        .order_by(RoadmapProgress.completed_at.asc())
        .first()
    )
    days_behind = 0
    if first_progress and first_progress.completed_at:
        days_since_start = (datetime.now(timezone.utc).date() - first_progress.completed_at.date()).days
        days_behind = max(0, days_since_start - days_completed)

    preferred_language = get_user_language(db, current_user.id)

    topic_out = None
    if current:
        topic_out = RoadmapTopicOut(
            id=current.id,
            day_number=current.day_number,
            subject=current.subject,
            title=current.title,
            task_description=current.task_description,
            resources=resolve_resources(current, preferred_language),
        )

    return CurrentRoadmapOut(
        topic=topic_out,
        days_completed=days_completed,
        total_days=total_days,
        days_behind_schedule=days_behind,
        is_roadmap_finished=current is None and total_days > 0,
    )


@router.get("/current", response_model=CurrentRoadmapOut)
def get_current_topic(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return _build_current_response(db, current_user)


@router.post("/topics/{topic_id}/complete", response_model=CurrentRoadmapOut)
def complete_topic(
    topic_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    topic = db.query(RoadmapTopic).filter(RoadmapTopic.id == topic_id).first()
    if not topic:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Topic not found")

    progress = (
        db.query(RoadmapProgress)
        .filter(RoadmapProgress.user_id == current_user.id, RoadmapProgress.topic_id == topic_id)
        .first()
    )
    if not progress:
        progress = RoadmapProgress(user_id=current_user.id, topic_id=topic_id)
        db.add(progress)

    progress.is_completed = "yes"
    progress.completed_at = datetime.now(timezone.utc)
    db.commit()

    return _build_current_response(db, current_user)


@router.get("/history", response_model=List[RoadmapHistoryItem])
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    all_topics = db.query(RoadmapTopic).order_by(RoadmapTopic.day_number).all()
    progress_by_topic = {
        p.topic_id: p
        for p in db.query(RoadmapProgress).filter(RoadmapProgress.user_id == current_user.id).all()
    }

    history = []
    for t in all_topics:
        p = progress_by_topic.get(t.id)
        history.append(RoadmapHistoryItem(
            day_number=t.day_number,
            title=t.title,
            is_completed=bool(p and p.is_completed == "yes"),
            completed_at=p.completed_at if p else None,
        ))
    return history
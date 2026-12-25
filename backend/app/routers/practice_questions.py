from datetime import datetime, timezone
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User
from app.models.practice_question import PracticeQuestion
from app.schemas.practice_question import (
    PracticeQuestionCreate,
    PracticeQuestionOut,
    PracticeQuestionUpdate,
)
from app.core.deps import get_current_user

router = APIRouter(prefix="/practice-questions", tags=["practice-questions"])


@router.get("", response_model=List[PracticeQuestionOut])
def list_questions(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(PracticeQuestion)
        .filter(PracticeQuestion.user_id == current_user.id)
        .order_by(PracticeQuestion.created_at.desc())
        .all()
    )


@router.post("", response_model=PracticeQuestionOut, status_code=status.HTTP_201_CREATED)
def create_question(
    data: PracticeQuestionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    question = PracticeQuestion(**data.model_dump(), user_id=current_user.id)
    db.add(question)
    db.commit()
    db.refresh(question)
    return question


@router.put("/{question_id}", response_model=PracticeQuestionOut)
def update_question(
    question_id: int,
    data: PracticeQuestionUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    question = (
        db.query(PracticeQuestion)
        .filter(PracticeQuestion.id == question_id, PracticeQuestion.user_id == current_user.id)
        .first()
    )
    if not question:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found")

    question.is_completed = data.is_completed
    question.completed_at = datetime.now(timezone.utc) if data.is_completed == "yes" else None
    db.commit()
    db.refresh(question)
    return question


@router.delete("/{question_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_question(
    question_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    question = (
        db.query(PracticeQuestion)
        .filter(PracticeQuestion.id == question_id, PracticeQuestion.user_id == current_user.id)
        .first()
    )
    if not question:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found")

    db.delete(question)
    db.commit()
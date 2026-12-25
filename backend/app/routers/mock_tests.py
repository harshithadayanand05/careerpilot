from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.models.user import User
from app.models.mock_test import MockTest, MockTestQuestion, MockTestAttempt
from app.schemas.mock_test import MockTestSummary, MockTestDetail, AttemptSubmit, AttemptResult
from app.core.deps import get_current_user

router = APIRouter(prefix="/mock-tests", tags=["mock-tests"])


@router.get("", response_model=List[MockTestSummary])
def list_tests(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    tests = db.query(MockTest).all()
    return [
        MockTestSummary(id=t.id, title=t.title, subject=t.subject, question_count=len(t.questions))
        for t in tests
    ]


@router.get("/{test_id}", response_model=MockTestDetail)
def get_test(
    test_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    test = db.query(MockTest).filter(MockTest.id == test_id).first()
    if not test:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Test not found")
    return test


@router.post("/{test_id}/submit", response_model=AttemptResult)
def submit_test(
    test_id: int,
    submission: AttemptSubmit,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    test = db.query(MockTest).filter(MockTest.id == test_id).first()
    if not test:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Test not found")

    questions_by_id = {q.id: q for q in test.questions}

    correct_count = 0
    for answer in submission.answers:
        question = questions_by_id.get(answer.question_id)
        if question and question.correct_option == answer.selected_option:
            correct_count += 1

    total = len(test.questions)
    score_percent = round((correct_count / total) * 100, 2) if total > 0 else 0.0

    attempt = MockTestAttempt(
        user_id=current_user.id,
        test_id=test.id,
        total_questions=total,
        correct_answers=correct_count,
        score_percent=score_percent,
        time_taken_seconds=submission.time_taken_seconds,
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)
    return attempt


@router.get("/attempts/history", response_model=List[AttemptResult])
def get_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(MockTestAttempt)
        .filter(MockTestAttempt.user_id == current_user.id)
        .order_by(MockTestAttempt.completed_at.desc())
        .all()
    )
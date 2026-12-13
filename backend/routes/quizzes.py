
from uuid import UUID
from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field

from security import get_current_user

import logging

from fastapi import HTTPException

from services.chunk_storage import get_document_chunks
from services.quiz_generator import generate_batched_quiz
from services.quiz_storage import save_generated_quiz
from services.ai_service import mock_ai_provider

from database import supabase_admin

from schemas.quiz_attempt import QuizSubmissionRequest
from services.quiz_scoring import calculate_quiz_score
from services.attempt_storage import save_quiz_attempt
from fastapi import Query
from services.attempt_history import get_attempt_history
from services.analytics_service import get_user_analytics


logger = logging.getLogger(__name__)


router = APIRouter(
    prefix="/api/quizzes",
    tags=["Quizzes"],
)


class GenerateQuizRequest(BaseModel):

    note_id: UUID

    title: str = Field(
        min_length=1,
        max_length=150,
    )

    question_count: int = Field(
        default=10,
        ge=1,
        le=20,
    )

    difficulty: Literal[
        "easy", "medium", "hard"
    ] = "medium"


@router.get("/health")
def quiz_health(
    current_user=Depends(get_current_user),
):

    return {
        "success": True,
        "message": "Quiz API is ready",
    }


@router.post("/generate", status_code=201)
def generate_quiz_endpoint(
    request: GenerateQuizRequest,
    current_user: dict = Depends(get_current_user),
):

    user_id = current_user["id"]
    note_id = str(request.note_id)

    try:

        chunks = get_document_chunks(
            note_id=note_id,
            user_id=user_id,
        )

        quiz = generate_batched_quiz(
            chunks=chunks,
            ai_provider=mock_ai_provider,
            question_count=request.question_count,
            difficulty=request.difficulty,
        )

        result = save_generated_quiz(
            user_id=user_id,
            note_id=note_id,
            title=request.title,
            difficulty=request.difficulty,
            quiz=quiz,
        )

        return {
            **result,
            "generation_mode": "mock",
            "requested_questions": request.question_count,
        }

    except ValueError as exc:

        if str(exc) == "Note not found":
            raise HTTPException(
                status_code=404,
                detail="Note not found",
            ) from exc

        raise HTTPException(
            status_code=422,
            detail=str(exc),
        ) from exc

    except Exception as exc:

        logger.exception("Quiz generation failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to generate quiz",
        ) from exc


@router.get("")
def get_quizzes(
    current_user: dict = Depends(get_current_user),
):

    user_id = current_user["id"]

    try:

        response = (
            supabase_admin
            .table("quizzes")
            .select("*")
            .eq("user_id", user_id)
            .order("created_at", desc=True)
            .limit(100)
            .execute()
        )

        quizzes = response.data or []

        return {
            "success": True,
            "total": len(quizzes),
            "quizzes": quizzes,
        }

    except Exception as exc:

        logger.exception("Unable to retrieve quizzes")

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve quizzes",
        ) from exc

@router.get("/attempts")
def list_quiz_attempts(
    limit: int = Query(default=50, ge=1, le=100),
    current_user: dict = Depends(get_current_user),
):

    user_id = current_user["id"]

    try:

        attempts = get_attempt_history(
            user_id=user_id,
            limit=limit,
        )

        return {
            "success": True,
            "total": len(attempts),
            "attempts": attempts,
        }

    except Exception as exc:

        logger.exception(
            "Failed to fetch quiz attempt history"
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to fetch quiz attempt history",
        ) from exc


@router.get("/analytics")
def get_analytics(
    current_user: dict = Depends(get_current_user)
):
    user_id = current_user["id"]

    try:
        analytics = get_user_analytics(user_id)

        return {
            "success": True,
            "analytics": analytics
        }

    except Exception as exc:

        logger.exception(
            "Failed to fetch user analytics"
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to fetch analytics"
        ) from exc


@router.get("/{quiz_id}")
def get_quiz_details(
    quiz_id: UUID,
    current_user: dict = Depends(get_current_user),
):

    user_id = current_user["id"]

    try:

        quiz_response = (
            supabase_admin
            .table("quizzes")
            .select("*")
            .eq("id", str(quiz_id))
            .eq("user_id", user_id)
            .limit(1)
            .execute()
        )

        if not quiz_response.data:
            raise HTTPException(
                status_code=404,
                detail="Quiz not found",
            )

        quiz = quiz_response.data[0]

        questions_response = (
            supabase_admin
            .table("questions")
            .select("id, question, options, position")
            .eq("quiz_id", str(quiz_id))
            .order("position")
            .execute()
        )

        questions = questions_response.data or []

        return {
            "success": True,
            "quiz": quiz,
            "total_questions": len(questions),
            "questions": questions,
        }

    except HTTPException:
        raise

    except Exception as exc:

        logger.exception("Unable to retrieve quiz details")

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve quiz details",
        ) from exc


@router.post("/{quiz_id}/submit", status_code=201)
def submit_quiz(
    quiz_id: UUID,
    submission: QuizSubmissionRequest,
    current_user: dict = Depends(get_current_user),
):

    user_id = current_user["id"]

    try:

        # Validate answers and prepare results

        result = calculate_quiz_score(
            user_id=user_id,
            quiz_id=str(quiz_id),
            submission=submission,
        )

        # Save attempt and answers atomically

        attempt_id = save_quiz_attempt(
            user_id=user_id,
            quiz_id=str(quiz_id),
            submission=submission,
        )

        return {
            **result,
            "attempt_id": attempt_id,
            "message": "Quiz submitted successfully",
        }

    except ValueError as exc:

        if str(exc) == "Quiz not found":
            raise HTTPException(
                status_code=404,
                detail="Quiz not found",
            ) from exc

        raise HTTPException(
            status_code=422,
            detail=str(exc),
        ) from exc

    except Exception as exc:

        logger.exception("Quiz submission failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to submit quiz",
        ) from exc

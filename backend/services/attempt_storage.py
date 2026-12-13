
from uuid import UUID

from database import supabase_admin
from schemas.quiz_attempt import QuizSubmissionRequest


def save_quiz_attempt(
    user_id: str,
    quiz_id: str,
    submission: QuizSubmissionRequest,
) -> str:

    # Validate UUIDs

    user_id = str(UUID(str(user_id)))
    quiz_id = str(UUID(str(quiz_id)))

    # Prepare submitted answers

    answers = [
        {
            "question_id": str(answer.question_id),
            "selected_option": answer.selected_option,
        }
        for answer in submission.answers
    ]

    # Execute Supabase RPC

    response = supabase_admin.rpc(
        "save_quiz_attempt",
        {
            "p_user_id": user_id,
            "p_quiz_id": quiz_id,
            "p_answers": answers,
        },
    ).execute()

    # Verify saved attempt ID

    if not response.data:
        raise RuntimeError(
            "Quiz attempt storage failed"
        )

    attempt_id = str(UUID(str(response.data)))

    return attempt_id

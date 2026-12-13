
from uuid import UUID

from services.attempt_storage import supabase_admin


def get_attempt_history(
    user_id: str,
    limit: int = 50,
) -> list[dict]:

    # Validate user ID
    user_id = str(UUID(user_id))

    # Validate record limit
    if not 1 <= limit <= 100:
        raise ValueError(
            "Limit must be between 1 and 100"
        )

    # Fetch attempts from Supabase
    response = (
        supabase_admin
        .table("quiz_attempts")
        .select(
            "id,"
            "quiz_id,"
            "total_questions,"
            "correct_answers,"
            "score,"
            "started_at,"
            "completed_at,"
            "quizzes(title,difficulty)"
        )
        .eq("user_id", user_id)
        .order("completed_at", desc=True)
        .limit(limit)
        .execute()
    )

    return response.data or []

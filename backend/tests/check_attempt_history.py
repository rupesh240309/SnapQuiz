
from uuid import uuid4

from services.attempt_history import get_attempt_history
from services.attempt_storage import supabase_admin


def test_attempt_history():

    # Find an existing quiz attempt
    response = (
        supabase_admin
        .table("quiz_attempts")
        .select("user_id")
        .limit(1)
        .execute()
    )

    if not response.data:
        raise RuntimeError("No quiz attempts found")

    user_id = response.data[0]["user_id"]

    # Fetch attempt history
    attempts = get_attempt_history(user_id)

    print("\n--- QUIZ ATTEMPT HISTORY ---\n")

    assert attempts, "No attempts returned"

    for attempt in attempts:

        quiz = attempt.get("quizzes") or {}

        print("Quiz:", quiz.get("title"))
        print("Difficulty:", quiz.get("difficulty"))
        print("Score:", attempt["score"])
        print("Correct:", attempt["correct_answers"])
        print("Total:", attempt["total_questions"])
        print("Completed:", attempt["completed_at"])
        print("-" * 40)

    print("Total attempts:", len(attempts))

    # Test record limit
    limited = get_attempt_history(user_id, limit=1)

    assert len(limited) == 1

    print("Record limit test: PASSED")

    # Test data isolation
    unknown_user = str(uuid4())

    assert get_attempt_history(unknown_user) == []

    print("Unknown user test: PASSED")

    # Test invalid limit
    try:
        get_attempt_history(user_id, limit=101)
    except ValueError:
        print("Invalid limit test: PASSED")
    else:
        raise AssertionError("Invalid limit accepted")

    print("\nALL HISTORY TESTS PASSED")


if __name__ == "__main__":
    test_attempt_history()

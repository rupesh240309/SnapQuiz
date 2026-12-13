
import json
from uuid import uuid4

from database import supabase_admin
from services.analytics_service import get_user_analytics


def test_analytics():

    # Find a user with saved quiz attempts
    response = (
        supabase_admin
        .table("quiz_attempts")
        .select("user_id")
        .limit(1)
        .execute()
    )

    if not response.data:
        raise RuntimeError("No quiz attempts found.")

    user_id = response.data[0]["user_id"]

    # Fetch analytics
    analytics = get_user_analytics(user_id)

    print("\n===== SNAPQUIZ ANALYTICS =====\n")

    print(json.dumps(analytics, indent=4))

    # Validate calculations
    assert analytics["total_attempts"] > 0

    assert 0 <= analytics["average_score"] <= 100

    assert 0 <= analytics["best_score"] <= 100

    assert 0 <= analytics["overall_accuracy"] <= 100

    assert analytics["best_score"] >= analytics["average_score"]

    assert (
        analytics["correct_answers"]
        + analytics["incorrect_answers"]
        == analytics["total_questions"]
    )

    assert len(analytics["performance_trend"]) == min(
        analytics["total_attempts"], 30
    )

    print("\n[PASS] Analytics validation")


def test_empty_history():

    analytics = get_user_analytics(str(uuid4()))

    assert analytics["total_attempts"] == 0
    assert analytics["average_score"] == 0
    assert analytics["best_score"] == 0
    assert analytics["total_questions"] == 0
    assert analytics["overall_accuracy"] == 0
    assert analytics["performance_trend"] == []

    print("[PASS] Empty history validation")


if __name__ == "__main__":

    test_analytics()
    test_empty_history()

    print("\nAll analytics tests passed!")

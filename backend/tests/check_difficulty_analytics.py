
import json

from uuid import uuid4
from database import supabase_admin
from services.analytics_service import get_user_analytics


def test_difficulty_analytics():

    # Find a user with saved attempts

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

    # Fetch analytics

    analytics = get_user_analytics(user_id)

    difficulty_data = analytics["difficulty_performance"]

    # Test 1: All difficulty levels exist

    assert len(difficulty_data) == 3

    levels = {
        item["difficulty"]
        for item in difficulty_data
    }

    assert levels == {"Easy", "Medium", "Hard"}

    print("PASS: All difficulty levels exist")

    # Test 2: Attempt counts match

    total = sum(
        item["total_attempts"]
        for item in difficulty_data
    )

    assert total == analytics["total_attempts"]

    print("PASS: Attempt counts match")

    # Test 3: Average score validation

    for item in difficulty_data:

        assert item["total_attempts"] >= 0

        if item["total_attempts"] == 0:
            assert item["average_score"] is None

        else:
            assert 0 <= item["average_score"] <= 100

    print("PASS: Average score validation")

    # Test 4: User without attempts

    empty = get_user_analytics(str(uuid4()))

    for item in empty["difficulty_performance"]:

        assert item["total_attempts"] == 0
        assert item["average_score"] is None

    print("PASS: Empty analytics validation")

    # Display results

    print(json.dumps(difficulty_data, indent=4))

    print("\nAll difficulty analytics checks passed!")


if __name__ == "__main__":
    test_difficulty_analytics()


import json

from uuid import uuid4
from database import supabase_admin
from services.analytics_service import get_user_analytics


def test_subject_analytics():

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

    analytics = get_user_analytics(user_id)

    subjects = analytics["subject_performance"]

    # Test 1: Subject data exists

    assert len(subjects) > 0

    print("PASS: Subject data exists")

    # Test 2: No duplicate subjects

    names = [
        item["subject"].casefold()
        for item in subjects
    ]

    assert len(names) == len(set(names))

    print("PASS: No duplicate subjects")

    # Test 3: Total attempts match

    assert sum(
        item["total_attempts"]
        for item in subjects
    ) == analytics["total_attempts"]

    print("PASS: Total attempts match")

    # Test 4: Total questions match

    assert sum(
        item["total_questions"]
        for item in subjects
    ) == analytics["total_questions"]

    print("PASS: Total questions match")

    # Test 5: Correct answers match

    assert sum(
        item["correct_answers"]
        for item in subjects
    ) == analytics["correct_answers"]

    print("PASS: Correct answers match")

    # Test 6: Validate calculations

    for item in subjects:

        assert item["total_attempts"] > 0

        assert item["total_questions"] > 0

        assert (
            0 <= item["correct_answers"]
            <= item["total_questions"]
        )

        assert 0 <= item["average_score"] <= 100

        expected_accuracy = round(
            item["correct_answers"]
            / item["total_questions"] * 100,
            2
        )

        assert item["accuracy"] == expected_accuracy

    print("PASS: Subject calculations validated")

    # Test 7: Empty analytics

    empty = get_user_analytics(str(uuid4()))

    assert empty["subject_performance"] == []

    print("PASS: Empty analytics validation")

    # Display results

    print(json.dumps(subjects, indent=4))

    print("\nAll subject analytics checks passed!")


if __name__ == "__main__":
    test_subject_analytics()

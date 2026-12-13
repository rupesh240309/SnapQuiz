
from uuid import UUID
from database import supabase_admin


def get_user_analytics(user_id: str) -> dict:

    user_id = str(UUID(user_id))

    attempts = []
    page_size = 500
    offset = 0

    # Fetch all attempts using pagination
    while True:

        response = (
            supabase_admin
            .table("quiz_attempts")
            .select(
                "id,score,total_questions,"
                "correct_answers,completed_at,"
                "quizzes(difficulty,notes(subject))"
            )
            .eq("user_id", user_id)
            .order("completed_at", desc=True)
            .order("id", desc=True)
            .range(offset, offset + page_size - 1)
            .execute()
        )

        records = response.data or []

        attempts.extend(records)

        if len(records) < page_size:
            break

        offset += page_size

    # Calculate statistics
    total_attempts = len(attempts)

    total_questions = sum(
        attempt["total_questions"]
        for attempt in attempts
    )

    correct_answers = sum(
        attempt["correct_answers"]
        for attempt in attempts
    )

    scores = [
        float(attempt["score"])
        for attempt in attempts
    ]

    average_score = (
        round(sum(scores) / total_attempts, 2)
        if total_attempts > 0
        else 0
    )

    best_score = max(scores, default=0)

    overall_accuracy = (
        round(
            correct_answers / total_questions * 100,
            2
        )
        if total_questions > 0
        else 0
    )


    # Difficulty-wise performance

    difficulty_performance = []

    for level in ["Easy", "Medium", "Hard"]:

        level_attempts = [
            attempt
            for attempt in attempts
            if (
                (attempt.get("quizzes") or {})
                .get("difficulty", "")
                .lower()
                == level.lower()
            )
        ]

        level_total = len(level_attempts)

        level_average = (
            round(
                sum(
                    float(attempt["score"])
                    for attempt in level_attempts
                ) / level_total,
                2
            )
            if level_total > 0
            else None
        )

        difficulty_performance.append({
            "difficulty": level,
            "total_attempts": level_total,
            "average_score": level_average,
        })
    
    # Subject-wise performance

    subject_groups = {}

    for attempt in attempts:

        quiz = attempt.get("quizzes") or {}
        note = quiz.get("notes") or {}

        subject = (
            note.get("subject") or "Uncategorized"
        ).strip() or "Uncategorized"

        subject_key = subject.casefold()

        if subject_key not in subject_groups:

            subject_groups[subject_key] = {
                "subject": subject,
                "total_attempts": 0,
                "total_questions": 0,
                "correct_answers": 0,
                "total_score": 0,
            }

        group = subject_groups[subject_key]

        group["total_attempts"] += 1

        group["total_questions"] += (
            attempt["total_questions"]
        )

        group["correct_answers"] += (
            attempt["correct_answers"]
        )

        group["total_score"] += float(
            attempt["score"]
        )

    # Calculate subject statistics

    subject_performance = []

    for group in subject_groups.values():

        average_score = round(
            group["total_score"] /
            group["total_attempts"],
            2
        )

        accuracy = (
            round(
                group["correct_answers"] /
                group["total_questions"] * 100,
                2
            )
            if group["total_questions"] > 0
            else None
        )

        subject_performance.append({
            "subject": group["subject"],
            "total_attempts": group["total_attempts"],
            "total_questions": group["total_questions"],
            "correct_answers": group["correct_answers"],
            "average_score": average_score,
            "accuracy": accuracy,
        })

    subject_performance.sort(
        key=lambda item: item["subject"].casefold()
    )



    # Latest 30 attempts for performance chart
    performance_trend = [
        {
            "attempt_id": attempt["id"],
            "score": float(attempt["score"]),
            "completed_at": attempt["completed_at"],
        }
        for attempt in reversed(attempts[:30])
    ]

    return {
        "total_attempts": total_attempts,
        "average_score": average_score,
        "best_score": best_score,
        "total_questions": total_questions,
        "correct_answers": correct_answers,
        "incorrect_answers": (
            total_questions - correct_answers
        ),
        "overall_accuracy": overall_accuracy,
        "performance_trend": performance_trend,
        "difficulty_performance": difficulty_performance,
        "subject_performance": subject_performance,
    }

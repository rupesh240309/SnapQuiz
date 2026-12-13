
from database import supabase_admin

from schemas.quiz_attempt import QuizSubmissionRequest
from services.attempt_storage import save_quiz_attempt


def main():

    # Retrieve an existing mock test quiz

    quiz_response = (
        supabase_admin
        .table("quizzes")
        .select("id, user_id, title")
        .eq("title", "Storage Test Quiz")
        .order("created_at", desc=True)
        .limit(1)
        .execute()
    )

    if not quiz_response.data:
        raise RuntimeError("No storage test quiz found")

    quiz = quiz_response.data[0]

    print("Quiz:", quiz["title"])

    # Retrieve quiz questions

    questions_response = (
        supabase_admin
        .table("questions")
        .select("id, correct_option")
        .eq("quiz_id", quiz["id"])
        .order("position")
        .execute()
    )

    questions = questions_response.data or []

    if not questions:
        raise RuntimeError("No questions found")

    # Prepare correct answers for storage testing

    submission = QuizSubmissionRequest(
        answers=[
            {
                "question_id": question["id"],
                "selected_option": question["correct_option"],
            }
            for question in questions
        ]
    )

    # Save attempt through RPC

    attempt_id = save_quiz_attempt(
        user_id=quiz["user_id"],
        quiz_id=quiz["id"],
        submission=submission,
    )

    print("Attempt ID:", attempt_id)

    # Verify saved attempt

    attempt_response = (
        supabase_admin
        .table("quiz_attempts")
        .select("*")
        .eq("id", attempt_id)
        .single()
        .execute()
    )

    attempt = attempt_response.data

    # Verify individual answers

    answers_response = (
        supabase_admin
        .table("attempt_answers")
        .select("*")
        .eq("attempt_id", attempt_id)
        .execute()
    )

    saved_answers = answers_response.data or []

    assert attempt["total_questions"] == len(questions)
    assert attempt["correct_answers"] == len(questions)
    assert float(attempt["score"]) == 100.0
    assert len(saved_answers) == len(questions)
    assert all(
        answer["is_correct"] is True
        for answer in saved_answers
    )

    print("Total questions:", attempt["total_questions"])
    print("Correct answers:", attempt["correct_answers"])
    print("Score:", attempt["score"])
    print("Saved answers:", len(saved_answers))

    print("Quiz attempt storage test PASSED")


if __name__ == "__main__":
    main()

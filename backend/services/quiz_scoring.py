
from uuid import UUID

from database import supabase_admin
from schemas.quiz_attempt import QuizSubmissionRequest


def calculate_quiz_score(
    user_id: str,
    quiz_id: str,
    submission: QuizSubmissionRequest,
) -> dict:

    user_id = str(UUID(str(user_id)))
    quiz_id = str(UUID(str(quiz_id)))

    # Verify quiz ownership

    quiz_response = (
        supabase_admin
        .table("quizzes")
        .select("id, title, difficulty")
        .eq("id", quiz_id)
        .eq("user_id", user_id)
        .limit(1)
        .execute()
    )

    if not quiz_response.data:
        raise ValueError("Quiz not found")

    quiz = quiz_response.data[0]

    # Retrieve actual questions and correct answers

    questions_response = (
        supabase_admin
        .table("questions")
        .select(
            "id, question, options, correct_option, "
            "explanation, source_quote, position"
        )
        .eq("quiz_id", quiz_id)
        .order("position")
        .execute()
    )

    questions = questions_response.data or []

    if not questions:
        raise ValueError("Quiz contains no questions")

    # Convert submitted answers into a dictionary

    submitted_answers = {
        str(answer.question_id): answer.selected_option
        for answer in submission.answers
    }

    expected_question_ids = {
        str(question["id"])
        for question in questions
    }

    # Verify all submitted questions belong to this quiz

    if set(submitted_answers) != expected_question_ids:
        raise ValueError(
            "Submit exactly one answer for every quiz question"
        )

    correct_answers = 0
    results = []

    # Calculate correctness

    for question in questions:

        question_id = str(question["id"])

        selected_option = submitted_answers[question_id]
        correct_option = question["correct_option"]

        is_correct = selected_option == correct_option

        if is_correct:
            correct_answers += 1

        results.append({
            "question_id": question_id,
            "question": question["question"],
            "options": question["options"],
            "selected_option": selected_option,
            "correct_option": correct_option,
            "is_correct": is_correct,
            "explanation": question["explanation"],
            "source_quote": question["source_quote"],
        })

    total_questions = len(questions)

    incorrect_answers = (
        total_questions - correct_answers
    )

    score = round(
        (correct_answers / total_questions) * 100,
        2,
    )

    return {
        "success": True,
        "quiz_id": quiz_id,
        "title": quiz["title"],
        "difficulty": quiz["difficulty"],
        "total_questions": total_questions,
        "correct_answers": correct_answers,
        "incorrect_answers": incorrect_answers,
        "score": score,
        "results": results,
    }

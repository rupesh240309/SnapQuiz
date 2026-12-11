
import json

from pydantic import ValidationError

from schemas.quiz import GeneratedQuiz
from services.source_validator import validate_question_source


def parse_quiz_response(
    raw_response: str,
    chunks: list[dict],
) -> GeneratedQuiz:

    if not raw_response or not raw_response.strip():
        raise ValueError("AI response is empty")

    try:
        data = json.loads(raw_response)

    except json.JSONDecodeError as exc:
        raise ValueError("AI returned invalid JSON") from exc

    try:
        quiz = GeneratedQuiz.model_validate(data)

    except ValidationError as exc:
        raise ValueError("Invalid quiz response structure") from exc

    valid_questions = [
        question
        for question in quiz.questions
        if validate_question_source(question, chunks)
    ]

    if not valid_questions:
        raise ValueError("No valid questions generated")

    return GeneratedQuiz(questions=valid_questions)

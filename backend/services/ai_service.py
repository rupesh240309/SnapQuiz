
from typing import Protocol

from schemas.quiz import GeneratedQuestion, GeneratedQuiz


class AIProvider(Protocol):

    def __call__(self, prompt: str) -> str:
        ...


def generate_test_question() -> GeneratedQuestion:

    question_data = {
        "question": "What does RAM stand for?",
        "options": [
            "Random Access Memory",
            "Read Access Memory",
            "Rapid Application Memory",
            "Remote Access Module",
        ],
        "correct_answer": "Random Access Memory",
        "explanation": "RAM stands for Random Access Memory.",
        "source_text": "RAM stands for Random Access Memory.",
        "page_number": 1,
    }

    return GeneratedQuestion.model_validate(question_data)


def mock_ai_provider(prompt: str) -> str:

    if not prompt.strip():
        raise ValueError("AI prompt cannot be empty")

    quiz = GeneratedQuiz(
        questions=[generate_test_question()]
    )

    return quiz.model_dump_json()


def execute_ai_request(
    prompt: str,
    provider: AIProvider,
) -> str:

    if not prompt.strip():
        raise ValueError("AI prompt cannot be empty")

    response = provider(prompt)

    if not isinstance(response, str):
        raise ValueError("Invalid AI response type")

    if not response.strip():
        raise ValueError("AI returned an empty response")

    return response

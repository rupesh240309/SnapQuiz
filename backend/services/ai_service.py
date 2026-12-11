
from schemas.quiz import GeneratedQuestion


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

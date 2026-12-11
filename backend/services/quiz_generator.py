from collections.abc import Callable

from schemas.quiz import GeneratedQuiz
from services.response_parser import parse_quiz_response


from services.prompt_builder import build_quiz_prompt
from services.token_manager import (
    select_chunks_within_budget,
)

from services.token_manager import create_chunk_batches
from services.retry_handler import execute_with_retry

def prepare_quiz_generation(
    chunks: list[dict],
    question_count: int = 5,
    difficulty: str = "medium",
    max_tokens: int = 6000,
) -> dict:

    if not chunks:
        raise ValueError("No document chunks available")

    selected_chunks = select_chunks_within_budget(
        chunks=chunks,
        max_tokens=max_tokens,
    )

    if not selected_chunks:
        raise ValueError(
            "No document chunks fit within the token budget"
        )

    prompt = build_quiz_prompt(
        chunks=selected_chunks,
        question_count=question_count,
        difficulty=difficulty,
    )

    return {
        "prompt": prompt,
        "selected_chunks": selected_chunks,
        "total_chunks": len(chunks),
        "used_chunks": len(selected_chunks),
        "question_count": question_count,
        "difficulty": difficulty,
    }


def generate_quiz(
    chunks: list[dict],
    ai_provider: Callable[[str], str],
    question_count: int = 5,
    difficulty: str = "medium",
    max_tokens: int = 6000,
) -> GeneratedQuiz:

    prepared = prepare_quiz_generation(
        chunks=chunks,
        question_count=question_count,
        difficulty=difficulty,
        max_tokens=max_tokens,
    )

    raw_response = execute_with_retry(
    lambda: ai_provider(prepared["prompt"])
)

    quiz = parse_quiz_response(
        raw_response=raw_response,
        chunks=prepared["selected_chunks"],
    )

    if len(quiz.questions) > question_count:
        raise ValueError(
            "AI returned more questions than requested"
        )

    return quiz


def prepare_batch_generation(
    chunks: list[dict],
    question_count: int = 10,
    difficulty: str = "medium",
    max_tokens: int = 6000,
) -> list[dict]:

    if not 1 <= question_count <= 20:
        raise ValueError(
            "Question count must be between 1 and 20"
        )

    batches = create_chunk_batches(
        chunks=chunks,
        max_tokens=max_tokens,
    )

    total_batches = len(batches)

    if question_count < total_batches:
        raise ValueError(
            "Question count must be at least the number of batches"
        )

    base_count, remainder = divmod(
        question_count,
        total_batches,
    )

    prepared_batches = []

    for index, batch in enumerate(batches):

        count = base_count + (
            1 if index < remainder else 0
        )

        prompt = build_quiz_prompt(
            chunks=batch,
            question_count=count,
            difficulty=difficulty,
        )

        prepared_batches.append({
            "batch_number": index + 1,
            "chunks": batch,
            "question_count": count,
            "prompt": prompt,
        })

    return prepared_batches


def generate_batched_quiz(
    chunks: list[dict],
    ai_provider: Callable[[str], str],
    question_count: int = 10,
    difficulty: str = "medium",
    max_tokens: int = 6000,
) -> GeneratedQuiz:

    prepared_batches = prepare_batch_generation(
        chunks=chunks,
        question_count=question_count,
        difficulty=difficulty,
        max_tokens=max_tokens,
    )

    all_questions = []
    seen_questions = set()

    for batch in prepared_batches:

        raw_response = execute_with_retry(
    lambda: ai_provider(batch["prompt"])
)

        quiz = parse_quiz_response(
            raw_response=raw_response,
            chunks=batch["chunks"],
        )

        if len(quiz.questions) > batch["question_count"]:
            raise ValueError(
                "AI exceeded batch question limit"
            )

        for question in quiz.questions:

            normalized = " ".join(
                question.question.casefold().split()
            )

            if normalized in seen_questions:
                continue

            seen_questions.add(normalized)
            all_questions.append(question)

    if not all_questions:
        raise ValueError(
            "No valid questions generated"
        )

    return GeneratedQuiz(
        questions=all_questions
    )

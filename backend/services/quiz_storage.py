
from uuid import UUID, uuid4

from database import supabase_admin
from schemas.quiz import GeneratedQuiz
from services.chunk_storage import get_document_chunks
from services.source_validator import normalize_text


def find_source_chunk(
    question,
    chunks: list[dict],
) -> str:

    source = normalize_text(question.source_text)

    if not source:
        raise ValueError("Question source is empty")

    for chunk in chunks:

        if chunk["page_number"] != question.page_number:
            continue

        content = normalize_text(chunk["content"])

        if source in content:
            return str(chunk["id"])

    raise ValueError("Question source chunk not found")


def save_generated_quiz(
    user_id: str,
    note_id: str,
    title: str,
    difficulty: str,
    quiz: GeneratedQuiz,
    language: str = "English",
) -> dict:

    user_id = str(UUID(str(user_id)))
    note_id = str(UUID(str(note_id)))

    title = title.strip()
    difficulty = difficulty.strip().capitalize()
    language = language.strip().capitalize()

    if not title:
        raise ValueError("Quiz title is required")

    if difficulty not in {"Easy", "Medium", "Hard"}:
        raise ValueError("Invalid difficulty")

    if language not in {"English", "Hindi", "Hinglish"}:
        raise ValueError("Invalid language")

    if not quiz.questions:
        raise ValueError("Quiz contains no questions")

    # Verify ownership and retrieve original chunks
    chunks = get_document_chunks(
        note_id=note_id,
        user_id=user_id,
    )

    quiz_id = str(uuid4())

    quiz_record = {
        "id": quiz_id,
        "user_id": user_id,
        "note_id": note_id,
        "title": title,
        "difficulty": difficulty,
        "language": language,
    }

    question_records = []

    for position, question in enumerate(
        quiz.questions,
        start=1,
    ):

        chunk_id = find_source_chunk(
            question,
            chunks,
        )

        correct_option = question.options.index(
            question.correct_answer
        )

        question_records.append({
            "id": str(uuid4()),
            "quiz_id": quiz_id,
            "note_id": note_id,
            "chunk_id": chunk_id,
            "question": question.question,
            "options": question.options,
            "correct_option": correct_option,
            "explanation": question.explanation,
            "topic": "General",
            "source_quote": question.source_text,
            "position": position,
        })

    try:

        quiz_response = (
            supabase_admin
            .table("quizzes")
            .insert(quiz_record)
            .execute()
        )

        if not quiz_response.data:
            raise RuntimeError("Quiz storage failed")

        questions_response = (
            supabase_admin
            .table("questions")
            .insert(question_records)
            .execute()
        )

        saved_count = len(
            questions_response.data or []
        )

        if saved_count != len(question_records):
            raise RuntimeError(
                "Unable to verify saved questions"
            )

    except Exception:

        # Remove incomplete quiz
        supabase_admin.table("quizzes").delete().eq(
            "id", quiz_id
        ).eq(
            "user_id", user_id
        ).execute()

        raise

    return {
        "success": True,
        "quiz_id": quiz_id,
        "title": title,
        "total_questions": saved_count,
        "difficulty": difficulty,
        "language": language,
    }

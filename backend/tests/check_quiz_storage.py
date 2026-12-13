
from database import supabase_admin
from schemas.quiz import GeneratedQuiz, GeneratedQuestion
from services.chunk_storage import get_document_chunks
from services.quiz_storage import save_generated_quiz


def main():

    response = (
        supabase_admin
        .table("notes")
        .select("id, user_id")
        .eq("status", "processed")
        .limit(1)
        .execute()
    )

    if not response.data:
        raise ValueError("No processed notes found")

    note = response.data[0]

    chunks = get_document_chunks(
        note_id=note["id"],
        user_id=note["user_id"],
    )

    chunk = chunks[0]

    source_text = chunk["content"][:150].strip()

    question = GeneratedQuestion(
        question="Is this source present in the document?",
        options=[
            "Yes",
            "No",
            "Not available",
            "Unknown",
        ],
        correct_answer="Yes",
        explanation="The source is present in the document.",
        source_text=source_text,
        page_number=chunk["page_number"],
    )

    quiz = GeneratedQuiz(
        questions=[question]
    )

    result = save_generated_quiz(
        user_id=note["user_id"],
        note_id=note["id"],
        title="Storage Test Quiz",
        difficulty="medium",
        quiz=quiz,
    )

    print("Quiz storage successful")
    print(result)


if __name__ == "__main__":
    main()

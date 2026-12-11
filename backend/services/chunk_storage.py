
from uuid import UUID

from database import supabase_admin


def save_document_chunks(
    note_id: str,
    chunks: list[dict],
) -> int:

    note_id = str(UUID(str(note_id)))

    if not chunks:
        raise ValueError("No document chunks available")

    records = []

    for chunk in chunks:

        records.append({
            "note_id": note_id,
            "chunk_index": chunk["chunk_index"],
            "page_number": chunk["page_number"],
            "content": chunk["content"],
        })

    response = (
        supabase_admin
        .table("document_chunks")
        .insert(records)
        .execute()
    )

    saved_count = len(response.data or [])

    if saved_count != len(records):
        raise RuntimeError(
            "Unable to verify all saved chunks"
        )

    return saved_count


def get_document_chunks(
    note_id: str,
    user_id: str,
) -> list[dict]:

    note_id = str(UUID(str(note_id)))
    user_id = str(UUID(str(user_id)))

    # Verify note ownership
    note_response = (
        supabase_admin
        .table("notes")
        .select("id, status")
        .eq("id", note_id)
        .eq("user_id", user_id)
        .limit(1)
        .execute()
    )

    notes = note_response.data or []

    if not notes:
        raise ValueError("Note not found")

    if notes[0]["status"] != "processed":
        raise ValueError(
            "PDF must be processed before quiz generation"
        )

    # Retrieve document chunks
    chunks = []
    batch_size = 500
    offset = 0

    while True:

        response = (
            supabase_admin
            .table("document_chunks")
            .select("id, chunk_index, page_number, content")
            .eq("note_id", note_id)
            .order("chunk_index")
            .range(offset, offset + batch_size - 1)
            .execute()
        )

        batch = response.data or []

        chunks.extend(batch)

        if len(batch) < batch_size:
            break

        offset += batch_size

    if not chunks:
        raise ValueError("No document chunks found")

    return chunks



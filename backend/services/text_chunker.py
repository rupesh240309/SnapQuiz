
def chunk_text(
    text: str,
    chunk_size: int = 2000,
    overlap: int = 200,
) -> list[str]:

    if chunk_size <= 0:
        raise ValueError("Chunk size must be positive")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError("Invalid chunk overlap")

    if not text or not text.strip():
        return []

    chunks = []
    start = 0

    while start < len(text):

        end = min(start + chunk_size, len(text))

        chunk = text[start:end].strip()

        if chunk:
            chunks.append(chunk)

        if end >= len(text):
            break

        start = end - overlap

    return chunks


def create_document_chunks(
    pages: list[dict],
    chunk_size: int = 2000,
    overlap: int = 200,
) -> list[dict]:

    document_chunks = []
    chunk_index = 0

    for page in pages:

        page_number = page["page_number"]
        text = page["text"]

        page_chunks = chunk_text(
            text,
            chunk_size,
            overlap,
        )

        for content in page_chunks:

            document_chunks.append({
                "chunk_index": chunk_index,
                "page_number": page_number,
                "content": content,
            })

            chunk_index += 1

    return document_chunks

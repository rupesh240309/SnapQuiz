
def estimate_tokens(text: str) -> int:
    return (len(text) + 3) // 4


def select_chunks_within_budget(
    chunks: list[dict],
    max_tokens: int = 6000,
) -> list[dict]:

    if max_tokens <= 0:
        raise ValueError("Token budget must be positive")

    selected_chunks = []
    used_tokens = 0

    for chunk in chunks:

        content = chunk["content"]

        if not content.strip():
            continue

        chunk_tokens = estimate_tokens(content)

        if used_tokens + chunk_tokens > max_tokens:
            continue

        selected_chunks.append(chunk)
        used_tokens += chunk_tokens

    return selected_chunks



def create_chunk_batches(
    chunks: list[dict],
    max_tokens: int = 6000,
    max_batches: int = 20,
) -> list[list[dict]]:

    if max_tokens <= 0 or max_batches <= 0:
        raise ValueError("Invalid budget limits")

    batches = []
    current_batch = []
    used_tokens = 0

    for chunk in chunks:

        content = chunk["content"]

        if not content.strip():
            continue

        tokens = estimate_tokens(content)

        if tokens > max_tokens:
            raise ValueError(
                "Individual chunk exceeds token budget"
            )

        if used_tokens + tokens > max_tokens:

            batches.append(current_batch)
            current_batch = []
            used_tokens = 0

        current_batch.append(chunk)
        used_tokens += tokens

    if current_batch:
        batches.append(current_batch)

    if len(batches) > max_batches:
        raise ValueError("Document exceeds batch limit")

    if not batches:
        raise ValueError("No usable document chunks")

    return batches

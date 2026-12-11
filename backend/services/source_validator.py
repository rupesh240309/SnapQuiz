
import re

from schemas.quiz import GeneratedQuestion


def normalize_text(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def validate_question_source(
    question: GeneratedQuestion,
    chunks: list[dict],
) -> bool:

    source = normalize_text(question.source_text)

    if not source:
        return False

    for chunk in chunks:

        if chunk["page_number"] != question.page_number:
            continue

        content = normalize_text(chunk["content"])

        if source in content:
            return True

    return False

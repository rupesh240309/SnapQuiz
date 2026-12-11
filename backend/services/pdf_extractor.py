import re
from io import BytesIO

from pypdf import PdfReader


def clean_text(text: str) -> str:

    if not text:
        return ""

    # Normalize line endings
    text = text.replace("\r\n", "\n")
    text = text.replace("\r", "\n")

    # Remove null characters
    text = text.replace("\x00", "")

    # Normalize non-breaking spaces
    text = text.replace("\u00a0", " ")

    # Remove repeated horizontal spaces
    text = re.sub(r"[ \t]+", " ", text)

    # Remove extra spaces from each line
    text = "\n".join(
        line.strip() for line in text.split("\n")
    )

    # Remove excessive blank lines
    text = re.sub(r"\n{3,}", "\n\n", text)

    return text.strip()


def extract_pdf_text(pdf_bytes: bytes) -> dict:

    if not pdf_bytes:
        raise ValueError("PDF file is empty")

    reader = PdfReader(BytesIO(pdf_bytes))

    if reader.is_encrypted:
        raise ValueError("Encrypted PDFs are not supported")

    pages = []
    total_characters = 0

    for page_number, page in enumerate(
        reader.pages, start=1
    ):
        text = page.extract_text() or ""
        text = clean_text(text)

        character_count = len(text)
        total_characters += character_count

        pages.append({
            "page_number": page_number,
            "text": text,
            "character_count": character_count,
        })

    return {
        "total_pages": len(reader.pages),
        "total_characters": total_characters,
        "pages": pages,
    }


def detect_scanned_pages(
    pages: list[dict],
    min_characters: int = 30,
) -> dict:

    scanned_pages = []
    text_pages = []

    for page in pages:

        page_number = page["page_number"]
        text = page["text"]

        character_count = len(
            "".join(text.split())
        )

        if character_count < min_characters:
            scanned_pages.append(page_number)
        else:
            text_pages.append(page_number)

    total_pages = len(pages)

    if total_pages == 0:
        document_type = "empty"

    elif len(scanned_pages) == total_pages:
        document_type = "scanned"

    elif scanned_pages:
        document_type = "mixed"

    else:
        document_type = "text"

    return {
        "document_type": document_type,
        "requires_ocr": bool(scanned_pages),
        "scanned_pages": scanned_pages,
        "text_pages": text_pages,
        "total_pages": total_pages,
    }

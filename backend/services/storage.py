
from uuid import UUID

from database import supabase_admin


BUCKET_NAME = "notes-pdfs"
MAX_FILE_SIZE = 20 * 1024 * 1024


# Generate user-specific storage path

def get_storage_path(
    user_id: str,
    note_id: str,
) -> str:

    user_id = str(UUID(user_id))
    note_id = str(UUID(note_id))

    return f"{user_id}/{note_id}.pdf"


# Upload PDF

def upload_pdf(
    user_id: str,
    note_id: str,
    file_content: bytes,
) -> str:

    if not file_content:
        raise ValueError("PDF file is empty")

    if len(file_content) > MAX_FILE_SIZE:
        raise ValueError("PDF exceeds 20 MB limit")

    if not file_content.startswith(b"%PDF-"):
        raise ValueError("Invalid PDF file")

    path = get_storage_path(user_id, note_id)

    supabase_admin.storage.from_(BUCKET_NAME).upload(
        path=path,
        file=file_content,
        file_options={
            "content-type": "application/pdf",
            "upsert": "false",
        },
    )

    return path


# Download PDF

def download_pdf(
    user_id: str,
    note_id: str,
) -> bytes:

    path = get_storage_path(user_id, note_id)

    return supabase_admin.storage.from_(
        BUCKET_NAME
    ).download(path)


# Generate temporary download URL

def create_signed_url(
    user_id: str,
    note_id: str,
) -> str:

    path = get_storage_path(user_id, note_id)

    result = supabase_admin.storage.from_(
        BUCKET_NAME
    ).create_signed_url(path, 300)

    return result["signedURL"]


# Delete PDF

def delete_pdf(
    user_id: str,
    note_id: str,
):

    path = get_storage_path(user_id, note_id)

    return supabase_admin.storage.from_(
        BUCKET_NAME
    ).remove([path])


def download_pdf(storage_path: str) -> bytes:

    if not storage_path or not storage_path.strip():
        raise ValueError("Storage path is required")

    pdf_bytes = (
        supabase_admin
        .storage
        .from_("notes-pdfs")
        .download(storage_path)
    )

    if not pdf_bytes:
        raise ValueError("Downloaded PDF is empty")

    if not isinstance(pdf_bytes, bytes):
        raise TypeError("Invalid PDF data received")

    return pdf_bytes

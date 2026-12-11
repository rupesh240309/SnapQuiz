
import logging

from io import BytesIO
from uuid import uuid4
from uuid import UUID

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    UploadFile,
    HTTPException,
)

from pypdf import PdfReader

from database import supabase_admin
from security import get_current_user

from services.storage import (
    upload_pdf,
    delete_pdf,
    MAX_FILE_SIZE,
    download_pdf,
)

from services.pdf_extractor import (
    extract_pdf_text,
    detect_scanned_pages,
    clean_text,
)

from services.ocr_service import extract_ocr_text

from services.text_chunker import (
    create_document_chunks,
)

from services.chunk_storage import (
    save_document_chunks,
)



router = APIRouter(
    prefix="/api/notes",
    tags=["Notes"],
)

logger = logging.getLogger(__name__)


@router.post("/upload", status_code=201)
def upload_note(
    file: UploadFile = File(...),
    title: str = Form(...),
    subject: str = Form(...),
    description: str = Form(""),
    user: dict = Depends(get_current_user),
):

    user_id = user["id"]

    title = title.strip()
    subject = subject.strip()
    description = description.strip()

    # Validate metadata

    if not title or len(title) > 150:
        raise HTTPException(
            status_code=400,
            detail="Title must contain 1-150 characters",
        )

    if not subject or len(subject) > 100:
        raise HTTPException(
            status_code=400,
            detail="Invalid subject",
        )

    if len(description) > 500:
        raise HTTPException(
            status_code=400,
            detail="Description exceeds 500 characters",
        )

    # Validate file format

    if not (file.filename or "").lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed",
        )

    # Read file with size limit

    try:
        content = file.file.read(MAX_FILE_SIZE + 1)
    finally:
        file.file.close()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="PDF file is empty",
        )

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="PDF exceeds 20 MB limit",
        )

    if not content.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file",
        )

    # Validate PDF readability

    try:
        reader = PdfReader(BytesIO(content))

        if reader.is_encrypted:
            raise ValueError("Encrypted PDF")

        page_count = len(reader.pages)

        if page_count == 0:
            raise ValueError("PDF has no pages")

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="PDF is corrupted or password protected",
        )

    # Generate unique note ID

    note_id = str(uuid4())

    # Upload to Supabase Storage

    try:
        storage_path = upload_pdf(
            user_id=user_id,
            note_id=note_id,
            file_content=content,
        )

    except Exception:
        logger.exception("PDF storage upload failed")

        raise HTTPException(
            status_code=502,
            detail="Unable to upload PDF",
        )

    # Prepare database record

    note_data = {
        "id": note_id,
        "user_id": user_id,
        "title": title,
        "subject": subject,
        "description": description,
        "storage_path": storage_path,
        "file_size": len(content),
        "page_count": page_count,
        "status": "pending",
    }

    # Save metadata

    try:
        response = (
            supabase_admin
            .table("notes")
            .insert(note_data)
            .execute()
        )

        if not response.data:
            raise RuntimeError("Note record not returned")

    except Exception:
        logger.exception("Note metadata insert failed")

        # Attempt cleanup if insert failed

        try:
            delete_pdf(user_id, note_id)
        except Exception:
            logger.exception("PDF cleanup failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to save note details",
        )

    return {
        "success": True,
        "message": "PDF uploaded successfully",
        "note": response.data[0],
    }


@router.get("")
def get_notes(
    user: dict = Depends(get_current_user),
):
    user_id = user["id"]

    try:
        response = (
            supabase_admin
            .table("notes")
            .select(
                "id,title,subject,description,"
                "file_size,page_count,status,created_at"
            )
            .eq("user_id", user_id)
            .order("created_at", desc=True)
            .execute()
        )

        notes = response.data or []

        return {
            "success": True,
            "total": len(notes),
            "notes": notes,
        }

    except Exception:
        logger.exception("Failed to retrieve notes")

        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve notes",
        )


@router.get("/{note_id}/view")
def view_note(
    note_id: str,
    user: dict = Depends(get_current_user),
):
    user_id = user["id"]

    try:
        response = (
            supabase_admin
            .table("notes")
            .select("id,storage_path")
            .eq("id", note_id)
            .eq("user_id", user_id)
            .limit(1)
            .execute()
        )

        if not response.data:
            raise HTTPException(
                status_code=404,
                detail="Note not found",
            )

        note = response.data[0]

        signed_url = (
            supabase_admin
            .storage
            .from_("notes-pdfs")
            .create_signed_url(
                note["storage_path"],
                300,
            )
        )

        return {
            "success": True,
            "url": signed_url["signedURL"],
            "expires_in": 300,
        }

    except HTTPException:
        raise

    except Exception:
        logger.exception("Failed to generate PDF URL")

        raise HTTPException(
            status_code=500,
            detail="Unable to open PDF",
        )



@router.delete("/{note_id}")
def delete_note(
    note_id: UUID,
    user: dict = Depends(get_current_user),
):
    user_id = user["id"]
    note_id = str(note_id)

    try:
        response = (
            supabase_admin.table("notes")
            .select("id,storage_path,status")
            .eq("id", note_id)
            .eq("user_id", user_id)
            .limit(1)
            .execute()
        )

        if not response.data:
            raise HTTPException(
                status_code=404,
                detail="Note not found",
            )

        note = response.data[0]

        if note["status"] != "pending":
            raise HTTPException(
                status_code=409,
                detail="Only pending notes can be deleted",
            )

        for table in ["document_chunks", "quizzes"]:
            related = (
                supabase_admin.table(table)
                .select("id")
                .eq("note_id", note_id)
                .limit(1)
                .execute()
            )

            if related.data:
                raise HTTPException(
                    status_code=409,
                    detail="Note contains related learning data",
                )

        deleted = (
            supabase_admin.table("notes")
            .delete()
            .eq("id", note_id)
            .eq("user_id", user_id)
            .eq("status", "pending")
            .execute()
        )

        if not deleted.data:
            raise HTTPException(
                status_code=409,
                detail="Note could not be deleted",
            )

        try:
            supabase_admin.storage.from_(
                "notes-pdfs"
            ).remove([note["storage_path"]])

        except Exception:
            logger.exception(
                "Storage cleanup failed for note %s",
                note_id,
            )

            return {
                "success": True,
                "storage_deleted": False,
                "message": "Note deleted. Storage cleanup pending.",
            }

        return {
            "success": True,
            "storage_deleted": True,
            "message": "Note deleted successfully",
        }

    except HTTPException:
        raise

    except Exception:
        logger.exception("Note deletion failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to delete note",
        )


@router.post("/{note_id}/process")
def process_note(
    note_id: UUID,
    user: dict = Depends(get_current_user),
):

    note_id = str(note_id)
    user_id = user["id"]
    claimed = False

    try:

        # 1. Verify note ownership
        response = (
            supabase_admin
            .table("notes")
            .select("id,storage_path,status,page_count")
            .eq("id", note_id)
            .eq("user_id", user_id)
            .limit(1)
            .execute()
        )

        if not response.data:
            raise HTTPException(
                status_code=404,
                detail="Note not found",
            )

        note = response.data[0]

        # 2. Validate note status
        if note["status"] != "pending":
            raise HTTPException(
                status_code=409,
                detail="Note is not pending",
            )

        if (note["page_count"] or 0) > 100:
            raise HTTPException(
                status_code=413,
                detail="Maximum 100 pages supported",
            )

        # 3. Claim processing
        claim = (
            supabase_admin
            .table("notes")
            .update({"status": "processing"})
            .eq("id", note_id)
            .eq("user_id", user_id)
            .eq("status", "pending")
            .execute()
        )

        if not claim.data:
            raise HTTPException(
                status_code=409,
                detail="Note is already being processed",
            )

        claimed = True

        # 4. Download PDF
        pdf_bytes = download_pdf(
            note["storage_path"]
        )

        if len(pdf_bytes) > 20 * 1024 * 1024:
            raise HTTPException(
                status_code=413,
                detail="PDF exceeds 20 MB limit",
            )

        # 5. Extract text
        extracted = extract_pdf_text(pdf_bytes)

        if extracted["total_pages"] > 100:
            raise HTTPException(
                status_code=413,
                detail="Maximum 100 pages supported",
            )

        # 6. Detect scanned pages
        detection = detect_scanned_pages(
            extracted["pages"]
        )

        
        if detection["requires_ocr"]:

            for page in extracted["pages"]:

                if page["page_number"] in detection["scanned_pages"]:

                    ocr_text = extract_ocr_text(
                        pdf_bytes=pdf_bytes,
                        page_number=page["page_number"],
                    )

                    ocr_text = clean_text(ocr_text)

                    if len("".join(ocr_text.split())) < 30:
                        raise HTTPException(
                            status_code=422,
                            detail=(
                                "OCR could not extract enough text "
                                f"from page {page['page_number']}"
                            ),
                        )

                    page["text"] = ocr_text
                    page["character_count"] = len(ocr_text)

            extracted["total_characters"] = sum(
                page["character_count"]
                for page in extracted["pages"]
            )


        # 7. Generate chunks
        chunks = create_document_chunks(
            extracted["pages"]
        )

        if not chunks:
            raise HTTPException(
                status_code=422,
                detail="No readable text found",
            )

        # 8. Remove stale chunks from earlier failures
        (
            supabase_admin
            .table("document_chunks")
            .delete()
            .eq("note_id", note_id)
            .execute()
        )

        # 9. Save chunks
        saved_count = save_document_chunks(
            note_id,
            chunks,
        )

        # 10. Mark note as processed
        updated = (
            supabase_admin
            .table("notes")
            .update({
                "status": "processed",
                "page_count": extracted["total_pages"],
            })
            .eq("id", note_id)
            .eq("user_id", user_id)
            .eq("status", "processing")
            .execute()
        )

        if not updated.data:
            raise RuntimeError(
                "Unable to update note status"
            )

        return {
            "success": True,
            "message": "PDF processed successfully",
            "note_id": note_id,
            "status": "processed",
            "total_pages": extracted["total_pages"],
            "total_characters": extracted["total_characters"],
            "total_chunks": saved_count,
            "document_type": detection["document_type"],
        }

    except Exception as error:

        if claimed:
            try:
                (
                    supabase_admin
                    .table("notes")
                    .update({"status": "pending"})
                    .eq("id", note_id)
                    .eq("user_id", user_id)
                    .eq("status", "processing")
                    .execute()
                )

            except Exception:
                logger.exception(
                    "Unable to reset processing status"
                )

        if isinstance(error, HTTPException):
            raise

        logger.exception("PDF processing failed")

        raise HTTPException(
            status_code=500,
            detail="Unable to process PDF",
        )

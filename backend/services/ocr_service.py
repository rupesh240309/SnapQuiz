
import os

import pypdfium2 as pdfium
import pytesseract

from PIL import ImageOps

# Windows Tesseract configuration
TESSERACT_PATH = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)

if os.path.isfile(TESSERACT_PATH):
    pytesseract.pytesseract.tesseract_cmd = TESSERACT_PATH


def extract_ocr_text(
    pdf_bytes: bytes,
    page_number: int,
    language: str = "eng+hin",
) -> str:

    if not pdf_bytes:
        raise ValueError("PDF file is empty")

    document = pdfium.PdfDocument(pdf_bytes)

    try:
        if page_number < 1 or page_number > len(document):
            raise ValueError("Invalid page number")

        page = document[page_number - 1]

        try:
            bitmap = page.render(scale=3)

            try:
                image = bitmap.to_pil()
                image = ImageOps.grayscale(image)
                image = ImageOps.autocontrast(image)

                try:
                    text = pytesseract.image_to_string(
                        image,
                        lang=language,
                        config="--psm 3",
                        timeout=60,
                    )

                    return text.strip()

                finally:
                    image.close()

            finally:
                bitmap.close()

        finally:
            page.close()

    finally:
        document.close()

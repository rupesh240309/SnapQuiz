
import unittest

from pydantic import ValidationError
from schemas.quiz import GeneratedQuestion
from services.ai_service import generate_test_question
from services.source_validator import validate_question_source


class TestAIValidation(unittest.TestCase):

    def setUp(self):
        self.question = generate_test_question()

        self.chunks = [
            {
                "page_number": 1,
                "content": "RAM stands for Random Access Memory.",
            }
        ]

    def test_valid_source(self):
        self.assertTrue(
            validate_question_source(
                self.question, self.chunks
            )
        )

    def test_invalid_source(self):
        question = self.question.model_copy(
            update={"source_text": "Incorrect source text"}
        )

        self.assertFalse(
            validate_question_source(question, self.chunks)
        )

    def test_wrong_page(self):
        question = self.question.model_copy(
            update={"page_number": 99}
        )

        self.assertFalse(
            validate_question_source(question, self.chunks)
        )

    def test_invalid_answer(self):
        data = self.question.model_dump()
        data["correct_answer"] = "Invalid answer"

        with self.assertRaises(ValidationError):
            GeneratedQuestion.model_validate(data)

    def test_duplicate_options(self):
        data = self.question.model_dump()
        data["options"][1] = data["options"][0]

        with self.assertRaises(ValidationError):
            GeneratedQuestion.model_validate(data)


if __name__ == "__main__":
    unittest.main()

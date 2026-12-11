
import unittest

from schemas.quiz import GeneratedQuiz
from services.ai_service import generate_test_question
from services.quiz_generator import (
    generate_quiz,
    generate_batched_quiz,
    prepare_batch_generation,
)
from services.token_manager import create_chunk_batches
from services.retry_handler import execute_with_retry


class TestQuizGenerator(unittest.TestCase):

    def setUp(self):

        self.chunks = [
            {
                "page_number": 1,
                "content": "RAM stands for Random Access Memory.",
            }
        ]

        self.mock_response = GeneratedQuiz(
            questions=[generate_test_question()]
        ).model_dump_json()

    def mock_provider(self, prompt):
        return self.mock_response

    def test_single_quiz_generation(self):

        quiz = generate_quiz(
            self.chunks,
            self.mock_provider,
            question_count=1,
        )

        self.assertEqual(len(quiz.questions), 1)

    def test_empty_chunks(self):

        with self.assertRaises(ValueError):
            generate_quiz([], self.mock_provider)

    def test_invalid_question_count(self):

        with self.assertRaises(ValueError):
            prepare_batch_generation(
                self.chunks,
                question_count=0,
            )

    def test_chunk_batching(self):

        chunks = self.chunks * 30

        batches = create_chunk_batches(
            chunks,
            max_tokens=10,
        ) if False else create_chunk_batches(
            chunks,
            max_tokens=100,
        )

        self.assertEqual(
            sum(len(batch) for batch in batches),
            30,
        )

    def test_duplicate_removal(self):

        quiz = generate_batched_quiz(
            self.chunks * 2,
            self.mock_provider,
            question_count=2,
            max_tokens=10,
        )

        self.assertEqual(len(quiz.questions), 1)

    def test_invalid_json_response(self):

        with self.assertRaises(ValueError):
            generate_quiz(
                self.chunks,
                lambda prompt: "Invalid JSON",
                question_count=1,
            )

    def test_retry_success(self):

        attempts = []

        def operation():

            attempts.append(1)

            if len(attempts) < 3:
                raise TimeoutError("Temporary error")

            return "Success"

        result = execute_with_retry(
            operation,
            initial_delay=0,
        )

        self.assertEqual(result, "Success")
        self.assertEqual(len(attempts), 3)

    def test_retry_failure(self):

        def operation():
            raise TimeoutError("Request failed")

        with self.assertRaises(TimeoutError):
            execute_with_retry(
                operation,
                initial_delay=0,
            )


if __name__ == "__main__":
    unittest.main()

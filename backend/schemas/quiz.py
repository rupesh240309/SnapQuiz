
from pydantic import BaseModel, Field, model_validator


class GeneratedQuestion(BaseModel):

    question: str = Field(min_length=5)

    options: list[str] = Field(
        min_length=4,
        max_length=4,
    )

    correct_answer: str

    explanation: str = Field(min_length=1)

    source_text: str = Field(min_length=1)

    page_number: int = Field(ge=1)

    @model_validator(mode="after")
    def validate_question(self):

        normalized_options = [
            option.strip().casefold()
            for option in self.options
        ]

        if any(not option for option in normalized_options):
            raise ValueError("Options cannot be empty")

        if len(set(normalized_options)) != 4:
            raise ValueError("Options must be unique")

        if self.correct_answer not in self.options:
            raise ValueError(
                "Correct answer must match one option"
            )

        return self


class GeneratedQuiz(BaseModel):

    questions: list[GeneratedQuestion] = Field(
        max_length=20,
    )

    @model_validator(mode="after")
    def validate_unique_questions(self):

        seen = set()

        for item in self.questions:

            normalized = " ".join(
                item.question.casefold().split()
            )

            if normalized in seen:
                raise ValueError(
                    "Duplicate questions are not allowed"
                )

            seen.add(normalized)

        return self


from uuid import UUID

from pydantic import BaseModel, Field, model_validator


class SubmittedAnswer(BaseModel):

    question_id: UUID

    selected_option: int = Field(
        ge=0,
        le=3,
        strict=True,
    )


class QuizSubmissionRequest(BaseModel):

    answers: list[SubmittedAnswer] = Field(
        min_length=1,
        max_length=20,
    )

    @model_validator(mode="after")
    def validate_unique_answers(self):

        question_ids = [
            answer.question_id
            for answer in self.answers
        ]

        if len(question_ids) != len(set(question_ids)):
            raise ValueError(
                "Duplicate question answers are not allowed"
            )

        return self

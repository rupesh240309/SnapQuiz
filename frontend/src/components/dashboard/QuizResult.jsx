
import { Link } from "react-router-dom";

import {
  Trophy,
  RotateCcw,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  BookOpen,
} from "lucide-react";

export default function QuizResult({
  result,
  onRetry,
  basePath,
}) {

  const total = result.total_questions;
  const correct = result.correct_answers;
  const incorrect = result.incorrect_answers;
  const percentage = result.score;

  return (
    <section className="max-w-4xl mx-auto space-y-8">

      {/* Result Summary */}

      <div className="rounded-3xl border
      border-primary/20 bg-surface
      p-8 md:p-12 text-center">

        <div className="mx-auto w-20 h-20
        rounded-full bg-primary/10 text-primary
        flex items-center justify-center">

          <Trophy size={42} />

        </div>

        <h1 className="mt-6 text-3xl
        font-heading font-bold">

          Quiz Completed!

        </h1>

        <p className="mt-3 text-muted">
          {result.title}
        </p>

        {/* Circular Score Indicator */}

        <div className="relative mx-auto mt-8
        w-44 h-44">

          <svg
            viewBox="0 0 120 120"
            className="w-full h-full -rotate-90"
            aria-hidden="true"
          >

            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-border"
            />

            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 52}
              strokeDashoffset={
                2 * Math.PI * 52 *
                (1 - percentage / 100)
              }
              className="text-primary"
            />

          </svg>

          <div className="absolute inset-0 flex
          flex-col items-center justify-center">

            <span className="text-4xl
            font-heading font-bold text-primary">

              {percentage}%

            </span>

            <span className="text-xs text-muted mt-2">
              Your Score
            </span>

          </div>

        </div>

        <p className="mt-5 text-muted">

          You answered {correct} out of {total} correctly.

        </p>

        {/* Statistics */}

        <div className="mt-8 grid grid-cols-3 gap-3">

          {[
            ["Questions", total, "text-foreground"],
            ["Correct", correct, "text-primary"],
            ["Incorrect", incorrect, "text-red-400"],
          ].map(([label, value, color]) => (

            <div
              key={label}
              className="rounded-xl border
              border-border bg-background p-4"
            >

              <p className="text-xs text-muted">
                {label}
              </p>

              <p className={`mt-2 text-2xl
              font-bold ${color}`}>

                {value}

              </p>

            </div>

          ))}

        </div>

        {/* Action Buttons */}

        <div className="mt-8 flex flex-wrap
        justify-center gap-4">

          <button
            type="button"
            onClick={onRetry}
            className="flex items-center gap-2
            rounded-xl bg-primary text-background
            px-6 py-3 font-semibold"
          >

            <RotateCcw size={18} />

            Retry Quiz

          </button>

          <Link
            to={`${basePath}/quizzes`}
            className="flex items-center gap-2
            rounded-xl border border-border px-6 py-3"
          >

            <ArrowLeft size={18} />

            My Quizzes

          </Link>

        </div>

      </div>


      {/* Answer Review */}

      <div>

        <h2 className="text-2xl font-heading font-bold">
          Answer Review
        </h2>

        <p className="mt-2 text-sm text-muted">

          Review your answers and understand
          the correct concepts.

        </p>

      </div>

      {result.results.map((question, index) => {

        const isCorrect = question.is_correct;

        return (

          <article
            key={question.question_id}
            className="rounded-2xl border
            border-border bg-surface p-6 space-y-5"
          >

            {/* Question Heading */}

            <div className="flex items-start gap-3">

              {isCorrect ? (

                <CheckCircle2
                  className="text-primary shrink-0"
                  size={23}
                />

              ) : (

                <XCircle
                  className="text-red-400 shrink-0"
                  size={23}
                />

              )}

              <h3 className="font-semibold">

                {index + 1}. {question.question}

              </h3>

            </div>


            {/* All Answer Options */}

            <div className="space-y-3">

              {question.options.map((option, i) => {

                const correctOption =
                  i === question.correct_option;

                const selectedOption =
                  i === question.selected_option;

                return (

                  <div
                    key={i}
                    className={`flex items-center
                    gap-3 rounded-xl border p-4
                    ${
                      correctOption
                        ? "border-primary/40 bg-primary/10"
                        : selectedOption
                        ? "border-red-500/40 bg-red-500/10"
                        : "border-border bg-background"
                    }`}
                  >

                    <span className="font-semibold">

                      {String.fromCharCode(65 + i)}.

                    </span>

                    <span className="flex-1">
                      {option}
                    </span>

                    {correctOption && (

                      <CheckCircle2
                        size={20}
                        className="text-primary shrink-0"
                      />

                    )}

                    {selectedOption &&
                      !correctOption && (

                        <XCircle
                          size={20}
                          className="text-red-400 shrink-0"
                        />

                    )}

                  </div>

                );

              })}

            </div>


            {/* Selected Answer */}

            <p className={
              isCorrect
                ? "text-primary"
                : "text-red-400"
            }>

              Your answer:{" "}
              {question.options[question.selected_option]}

            </p>

            <p className="text-primary">

              Correct answer:{" "}
              {question.options[question.correct_option]}

            </p>


            {/* Explanation */}

            <div className="rounded-xl
            bg-background p-4">

              <p className="text-sm font-semibold">
                Explanation
              </p>

              <p className="mt-2 text-sm
              text-muted leading-relaxed">

                {question.explanation ||
                  "No explanation available."}

              </p>

            </div>


            {/* Original Source */}

            <div className="rounded-xl border
            border-border bg-background p-4">

              <div className="flex items-center
              gap-2 text-primary">

                <BookOpen size={18} />

                <p className="text-sm font-semibold">
                  Source from your notes
                </p>

              </div>

              <p className="mt-3 text-sm text-muted
              leading-relaxed break-words">

                {question.source_quote ||
                  "No source available."}

              </p>

            </div>

          </article>

        );

      })}


      {/* Database Status */}

      <div className="flex items-center
      justify-center gap-2 text-xs text-muted">

        <CheckCircle2
          size={16}
          className="text-primary"
        />

        Quiz attempt saved successfully.

      </div>

    </section>
  );
}

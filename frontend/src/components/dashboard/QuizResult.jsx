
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
  quiz,
  answers,
  onRetry,
  basePath,
}) {
  const total = quiz.questions.length;

  const correct = quiz.questions.filter(
    (question) =>
      answers[question.id] === question.correctAnswer
  ).length;

  const incorrect = total - correct;

  const percentage = Math.round(
    (correct / total) * 100
  );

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

          Quiz Completed

        </h1>

        <p className="mt-3 text-muted">
          {quiz.title}
        </p>

        <div className="mt-8 text-6xl
        font-heading font-bold text-primary">

          {percentage}%

        </div>

        <p className="mt-3 text-muted">
          You answered {correct} out of {total} correctly.
        </p>

        <div className="mt-8 grid
        grid-cols-3 gap-3">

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

      <h2 className="text-2xl font-heading font-bold">
        Answer Review
      </h2>

      {quiz.questions.map((question, index) => {
        const isCorrect =
          answers[question.id] === question.correctAnswer;

        return (

          <article
            key={question.id}
            className="rounded-2xl border
            border-border bg-surface p-6 space-y-4"
          >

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

            <p className={
              isCorrect ? "text-primary" : "text-red-400"
            }>

              Your answer:{" "}
              {question.options[answers[question.id]]}

            </p>

            <p className="text-primary">

              Correct answer:{" "}
              {question.options[question.correctAnswer]}

            </p>

            <div className="rounded-xl
            bg-background p-4">

              <p className="text-sm font-semibold">
                Explanation
              </p>

              <p className="mt-2 text-sm
              text-muted leading-relaxed">

                {question.explanation}

              </p>

            </div>

            <div className="flex items-start
            gap-2 text-xs text-muted">

              <BookOpen
                size={16}
                className="shrink-0"
              />

              {question.source
                ? question.source
                : "Demo question — no PDF source attached."}

            </div>

          </article>

        );
      })}

      <p className="text-xs text-muted text-center">
        Results are temporary and are not saved
        to the database yet.
      </p>

    </section>
  );
}

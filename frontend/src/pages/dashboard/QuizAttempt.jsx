
import { useState } from "react";

import {
  Link,
  useParams,
  useLocation,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BrainCircuit,
} from "lucide-react";

import { motion } from "motion/react";

import { quizData } from "../../data/quizData";
import QuizResult from "../../components/dashboard/QuizResult";

export default function QuizAttempt() {
  const { quizId } = useParams();
  const { pathname } = useLocation();

  const basePath = pathname.startsWith(
    "/dashboard-preview"
  )
    ? "/dashboard-preview"
    : "/dashboard";

  const quiz = quizData.find(
    (item) => item.id === quizId
  );

  if (!quiz) {
    return (
      <div className="space-y-5">
        <h1 className="text-2xl font-heading">
          Quiz not found
        </h1>

        <Link
          to={`${basePath}/quizzes`}
          className="text-primary"
        >
          Back to My Quizzes
        </Link>
      </div>
    );
  }

  return (
    <QuizSession
      key={quiz.id}
      quiz={quiz}
      basePath={basePath}
    />
  );
}

function QuizSession({ quiz, basePath }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const totalQuestions = quiz.questions.length;

  const currentQuestion =
    quiz.questions[currentIndex];

  const answeredCount = Object.keys(answers).length;

  const progress =
    (answeredCount / totalQuestions) * 100;

  function selectAnswer(optionIndex) {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: optionIndex,
    }));
  }

  function handleSubmit() {
    if (answeredCount !== totalQuestions) return;

    setSubmitted(true);
  }

  function handleRetry() {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <QuizResult
        quiz={quiz}
        answers={answers}
        onRetry={handleRetry}
        basePath={basePath}
      />
    );
  }

  return (
    <section className="max-w-4xl mx-auto space-y-8">

      <Link
        to={`${basePath}/quizzes`}
        className="inline-flex items-center
        gap-2 text-muted hover:text-primary"
      >

        <ArrowLeft size={18} />

        Back to My Quizzes

      </Link>

      <div className="flex items-center gap-3">

        <BrainCircuit
          size={30}
          className="text-primary"
        />

        <h1 className="text-2xl md:text-3xl
        font-heading font-bold">

          {quiz.title}

        </h1>

      </div>

      {/* Progress */}

      <div className="rounded-2xl border
      border-border bg-surface p-5">

        <div className="flex justify-between
        gap-3 text-sm mb-4">

          <span className="text-muted">

            Question {currentIndex + 1}
            {" "}of {totalQuestions}

          </span>

          <span className="text-primary">

            {answeredCount}/{totalQuestions} answered

          </span>

        </div>

        <div
          role="progressbar"
          aria-label="Questions answered"
          aria-valuenow={answeredCount}
          aria-valuemin={0}
          aria-valuemax={totalQuestions}
          className="h-2.5 rounded-full
          bg-background overflow-hidden"
        >

          <motion.div
            animate={{ width: `${progress}%` }}
            className="h-full bg-primary rounded-full"
          />

        </div>

      </div>

      {/* Question Card */}

      <motion.article
        key={currentQuestion.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-3xl border
        border-border bg-surface
        p-6 md:p-10 space-y-7"
      >

        <p className="text-xs text-primary
        tracking-widest font-semibold">

          QUESTION {currentIndex + 1}

        </p>

        <h2 className="text-xl md:text-2xl
        font-heading font-semibold leading-relaxed">

          {currentQuestion.question}

        </h2>

        <div className="space-y-4">

          {currentQuestion.options.map((option, index) => {
            const selected =
              answers[currentQuestion.id] === index;

            return (

              <button
                key={index}
                type="button"
                aria-pressed={selected}
                onClick={() => selectAnswer(index)}
                className={`w-full flex items-center
                gap-4 rounded-xl border p-4
                text-left transition-colors
                ${
                  selected
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/40"
                }`}
              >

                <span className={`w-9 h-9 shrink-0
                rounded-lg flex items-center
                justify-center font-semibold
                ${
                  selected
                    ? "bg-primary text-background"
                    : "bg-background text-muted"
                }`}>

                  {String.fromCharCode(65 + index)}

                </span>

                <span className="flex-1">
                  {option}
                </span>

                {selected && (

                  <CheckCircle2
                    size={20}
                    className="text-primary shrink-0"
                  />

                )}

              </button>

            );
          })}

        </div>

      </motion.article>

      {/* Question Navigation */}

      <div className="flex flex-wrap gap-3">

        {quiz.questions.map((question, index) => (

          <button
            key={question.id}
            type="button"
            aria-label={`Go to question ${index + 1}`}
            aria-current={
              index === currentIndex ? "step" : undefined
            }
            onClick={() => setCurrentIndex(index)}
            className={`w-11 h-11 rounded-xl border
            font-semibold transition-colors
            ${
              index === currentIndex
                ? "border-primary bg-primary text-background"
                : answers[question.id] !== undefined
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted"
            }`}
          >

            {index + 1}

          </button>

        ))}

      </div>

      {/* Controls */}

      <div className="flex flex-wrap
      justify-between gap-4">

        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() =>
            setCurrentIndex((index) => index - 1)
          }
          className="flex items-center gap-2
          rounded-xl border border-border
          px-5 py-3 disabled:opacity-30"
        >

          <ArrowLeft size={18} />

          Previous

        </button>

        {currentIndex < totalQuestions - 1 ? (

          <button
            type="button"
            onClick={() =>
              setCurrentIndex((index) => index + 1)
            }
            className="flex items-center gap-2
            rounded-xl bg-primary text-background
            px-6 py-3 font-semibold"
          >

            Next Question

            <ArrowRight size={18} />

          </button>

        ) : (

          <button
            type="button"
            disabled={answeredCount !== totalQuestions}
            onClick={handleSubmit}
            className="rounded-xl bg-primary
            text-background px-6 py-3
            font-semibold disabled:opacity-40"
          >

            Submit Quiz

          </button>

        )}

      </div>

      {currentIndex === totalQuestions - 1 &&
        answeredCount !== totalQuestions && (

          <p className="text-sm text-muted text-right">
            Answer all questions before submitting.
          </p>

      )}

    </section>
  );
}

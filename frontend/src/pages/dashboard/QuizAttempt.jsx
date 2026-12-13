import QuizResult from "../../components/dashboard/QuizResult";
import { useState, useEffect } from "react";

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
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { motion } from "motion/react";

import {
  getQuizDetails,
  submitQuiz,
} from "../../services/quizService";



export default function QuizAttempt() {

  const { quizId } = useParams();
  const { pathname } = useLocation();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isPreview = pathname.startsWith(
    "/dashboard-preview"
  );

  const basePath = isPreview
    ? "/dashboard-preview"
    : "/dashboard";


  // Retrieve quiz from backend

  useEffect(() => {

    let active = true;

    async function loadQuiz() {

      setLoading(true);
      setError("");
      setQuiz(null);

      try {

        if (isPreview) {
          throw new Error(
            "Sign in to attempt a quiz."
          );
        }

        const response = await getQuizDetails(quizId);

        if (!response.quiz) {
          throw new Error("Quiz not found");
        }

        if (
          !Array.isArray(response.questions) ||
          response.questions.length === 0
        ) {
          throw new Error(
            "This quiz contains no questions."
          );
        }

        if (active) {

          setQuiz({
            ...response.quiz,
            questions: response.questions,
          });

        }

      } catch (err) {

        if (active) {

          const detail = err.response?.data?.detail;

          setError(
            typeof detail === "string"
              ? detail
              : err.message || "Unable to load quiz"
          );

        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    }

    loadQuiz();

    return () => {
      active = false;
    };

  }, [quizId, isPreview]);


  // Loading state

  if (loading) {

    return (

      <div className="flex items-center
      justify-center gap-3 py-24 text-muted">

        <LoaderCircle
          size={30}
          className="animate-spin text-primary"
        />

        Loading quiz...

      </div>

    );

  }


  // Error state

  if (error || !quiz) {

    return (

      <div className="space-y-5">

        <div className="flex items-center
        gap-3 text-red-400">

          <AlertCircle size={26} />

          <h1 className="text-2xl font-heading">

            {error || "Quiz not found"}

          </h1>

        </div>

        <Link
          to={`${basePath}/quizzes`}
          className="inline-flex items-center
          gap-2 text-primary"
        >

          <ArrowLeft size={18} />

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
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [result, setResult] = useState(null);

  const totalQuestions = quiz.questions.length;

  const currentQuestion =
    quiz.questions[currentIndex];

  const answeredCount = Object.keys(answers).length;

  const progress =
    (answeredCount / totalQuestions) * 100;

  const handleRetry = () => {
  setCurrentIndex(0);
  setAnswers({});
  setResult(null);
  setSubmitError("");
  setSubmitting(false);
};


  function selectAnswer(optionIndex) {

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: optionIndex,
    }));

  }


async function handleSubmit() {

  if (
    submitting ||
    result ||
    answeredCount !== totalQuestions
  ) {
    return;
  }

  try {

    setSubmitting(true);
    setSubmitError("");

    const response = await submitQuiz(
      quiz.id,
      answers
    );

    setResult(response);

  } catch (err) {

    const detail = err.response?.data?.detail;

    setSubmitError(
      typeof detail === "string"
        ? detail
        : "Unable to submit quiz. Please try again."
    );

  } finally {

    setSubmitting(false);

  }
}


if (result) {
  return (
    <QuizResult
      result={result}
      onRetry={handleRetry}
      basePath={basePath}
    />
  );
}


  return (

    <section className="max-w-4xl mx-auto space-y-8">

      {/* Back button */}

      <Link
        to={`${basePath}/quizzes`}
        className="inline-flex items-center
        gap-2 text-muted hover:text-primary"
      >

        <ArrowLeft size={18} />

        Back to My Quizzes

      </Link>


      {/* Quiz heading */}

      <div className="flex items-center gap-3">

        <BrainCircuit
          size={30}
          className="text-primary shrink-0"
        />

        <h1 className="text-2xl md:text-3xl
        font-heading font-bold break-words">

          {quiz.title}

        </h1>

      </div>


      {/* Quiz information */}

      <div className="flex flex-wrap gap-3
      text-sm text-muted">

        <span className="rounded-lg border
        border-border bg-surface px-3 py-2">

          {quiz.difficulty}

        </span>

        <span className="rounded-lg border
        border-border bg-surface px-3 py-2">

          {totalQuestions} Questions

        </span>

        <span className="rounded-lg border
        border-border bg-surface px-3 py-2">

          {quiz.language || "English"}

        </span>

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
  disabled={
    submitting ||
    answeredCount !== totalQuestions
  }
  onClick={handleSubmit}
  className="rounded-xl bg-primary
  text-background px-6 py-3
  font-semibold disabled:opacity-40
  disabled:cursor-not-allowed"
>
  {submitting ? "Submitting..." : "Submit Quiz"}
</button>


        )}

      
      </div>

      
      {currentIndex === totalQuestions - 1 &&
        answeredCount !== totalQuestions && (
          <p className="text-sm text-muted text-right">
            Answer all questions before submitting.
          </p>
        )}

      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30
          bg-red-500/10 p-4 text-red-400"
        >
          {submitError}
        </div>
      )}

    </section>
  );
}

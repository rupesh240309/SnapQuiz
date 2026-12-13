
import { useEffect, useState } from "react";

import {
  History,
  Trophy,
  CalendarDays,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import {
  getAttemptHistory,
} from "../../services/quizService";

export default function AttemptHistory() {

  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;

    async function loadHistory() {

      try {

        const response = await getAttemptHistory();

        if (active) {
          setAttempts(response.attempts || []);
        }

      } catch (err) {

        if (active) {
          setError("Unable to load quiz history.");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }

    }

    loadHistory();

    return () => {
      active = false;
    };

  }, []);

  if (loading) {
    return (
      <div className="flex justify-center p-10">
        <LoaderCircle
          className="animate-spin text-primary"
          size={30}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3
      rounded-xl border border-red-500/20
      bg-red-500/10 p-5 text-red-400">

        <AlertCircle size={20} />
        {error}

      </div>
    );
  }

  return (
    <section className="space-y-5">

      <div className="flex items-center gap-3">

        <History
          size={24}
          className="text-primary"
        />

        <h2 className="text-2xl font-heading font-bold">
          Attempt History
        </h2>

      </div>

      <p className="text-sm text-muted">
        Review your previous quiz attempts.
      </p>

      {attempts.length === 0 ? (

        <div className="rounded-2xl border
        border-border bg-surface p-8
        text-center text-muted">

          No quiz attempts yet.

        </div>

      ) : (

        <div className="space-y-3">

          {attempts.map((attempt) => (

            <article
              key={attempt.id}
              className="flex flex-wrap items-center
              justify-between gap-4 rounded-2xl
              border border-border bg-surface p-5"
            >

              <div className="flex items-center gap-4">

                <div className="w-12 h-12 shrink-0
                rounded-xl bg-primary/10
                text-primary flex items-center
                justify-center">

                  <Trophy size={24} />

                </div>

                <div>

                  <h3 className="font-semibold">

                    {attempt.quizzes?.title ||
                      "Untitled Quiz"}

                  </h3>

                  <p className="mt-1 text-sm text-muted">

                    {attempt.correct_answers} /{" "}
                    {attempt.total_questions} correct

                    {" · "}

                    {attempt.quizzes?.difficulty ||
                      "Unknown difficulty"}

                  </p>

                  <p className="mt-2 flex items-center
                  gap-2 text-xs text-muted">

                    <CalendarDays size={14} />

                    {attempt.completed_at
                      ? new Date(
                          attempt.completed_at
                        ).toLocaleString("en-IN")
                      : "Not completed"}

                  </p>

                </div>

              </div>

              <div className="text-right">

                <p className={`text-2xl font-bold
                  ${
                    attempt.score >= 70
                      ? "text-primary"
                      : attempt.score >= 40
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}>

                  {attempt.score}%

                </p>

                <p className="text-xs text-muted">
                  Score
                </p>

              </div>

            </article>

          ))}

        </div>

      )}

    </section>
  );
}

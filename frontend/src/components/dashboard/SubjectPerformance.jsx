
import { Target } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function SubjectPerformance({
  performance = [],
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="rounded-2xl border border-border
    bg-surface p-6 space-y-6">

      {/* Header */}

      <div className="flex items-center gap-3">

        <div className="w-12 h-12 rounded-xl
        bg-primary/10 text-primary flex
        items-center justify-center">

          <Target size={24} />

        </div>

        <div>
          <h2 className="text-xl font-heading font-bold">
            Subject Performance
          </h2>

          <p className="text-sm text-muted mt-1">
            Accuracy across your subjects
          </p>
        </div>

      </div>

      {/* Empty State */}

      {performance.length === 0 && (
        <div className="py-8 text-center">

          <Target
            size={40}
            className="mx-auto text-muted"
          />

          <h3 className="mt-4 font-semibold">
            No subject performance yet
          </h3>

          <p className="mt-2 text-sm text-muted">
            Complete quizzes to view subject analytics.
          </p>

        </div>
      )}

      {/* Performance Bars */}

      <div className="space-y-6">

        {performance.map((item, index) => {

          const score = Math.min(
            100,
            Math.max(0, item.accuracy ?? 0)
          );

          const hasAccuracy = item.accuracy != null;

          return (

            <div
              key={item.subject}
              className="space-y-3"
            >

              <div className="flex items-center
              justify-between gap-3">

                <div>

                  <span className="text-sm font-medium">
                    {item.subject}
                  </span>

                  <p className="mt-1 text-xs text-muted">
                    {item.total_attempts} attempts
                  </p>

                </div>

                <span className="text-sm font-semibold
                text-primary">

                  {hasAccuracy ? `${score}%` : "—"}

                </span>

              </div>

              <div
                role="progressbar"
                aria-label={`${item.subject} accuracy`}
                aria-valuenow={
                  hasAccuracy ? score : undefined
                }
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 rounded-full
                bg-background overflow-hidden"
              >

                <motion.div
                  initial={{
                    width: reduceMotion
                      ? `${score}%`
                      : 0,
                  }}
                  animate={{
                    width: `${score}%`,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.8,
                    delay: reduceMotion
                      ? 0
                      : Math.min(index * 0.15, 0.6),
                    ease: "easeOut",
                  }}
                  className={`h-full rounded-full ${
                    !hasAccuracy
                      ? "bg-zinc-500"
                      : score >= 80
                      ? "bg-primary"
                      : score >= 70
                      ? "bg-amber-400"
                      : "bg-red-400"
                  }`}
                />

              </div>

              {/* Additional Statistics */}

              <div className="grid grid-cols-2
              sm:grid-cols-4 gap-3 text-xs">

                <div>
                  <p className="text-muted">
                    Average Score
                  </p>
                  <p className="mt-1 font-semibold">
                    {item.average_score}%
                  </p>
                </div>

                <div>
                  <p className="text-muted">
                    Questions
                  </p>
                  <p className="mt-1 font-semibold">
                    {item.total_questions}
                  </p>
                </div>

                <div>
                  <p className="text-muted">
                    Correct
                  </p>
                  <p className="mt-1 font-semibold
                  text-green-400">
                    {item.correct_answers}
                  </p>
                </div>

                <div>
                  <p className="text-muted">
                    Incorrect
                  </p>
                  <p className="mt-1 font-semibold
                  text-red-400">
                    {item.total_questions -
                      item.correct_answers}
                  </p>
                </div>

              </div>

            </div>

          );
        })}

      </div>

      {/* Learning Insight */}

      {performance.length > 0 && (

        <div className="rounded-xl border
        border-primary/20 bg-primary/5 p-4">

          <h3 className="text-sm font-semibold text-primary">
            Learning Insight
          </h3>

          <p className="mt-2 text-xs text-muted
          leading-relaxed">

            Review subjects with lower accuracy.
            Complete more quizzes to build a clearer
            picture of your performance.

          </p>

        </div>

      )}

      <p className="text-xs text-muted">
        Based on your saved quiz attempts.
      </p>

    </section>
  );
}

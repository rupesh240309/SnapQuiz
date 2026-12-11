
import {
  motion,
  useReducedMotion,
} from "motion/react";

export default function TopicPerformance({ topics }) {
  const reduceMotion = useReducedMotion();

  const colors = {
    Strong: "bg-primary",
    Improving: "bg-amber-400",
    "Needs Practice": "bg-red-400",
    "Insufficient Data": "bg-zinc-500",
  };

  return (
    <section className="rounded-2xl border
    border-border bg-surface p-6 space-y-6">

      <div>
        <h2 className="text-xl font-heading font-bold">
          Topic Performance
        </h2>

        <p className="mt-2 text-sm text-muted">
          Accuracy across your learning topics.
        </p>
      </div>

      {topics.length === 0 && (
        <p className="text-sm text-muted">
          No performance data available.
        </p>
      )}

      {topics.map((topic) => (

        <div key={topic.id} className="space-y-3">

          <div className="flex items-center
          justify-between gap-4">

            <div>
              <h3 className="text-sm font-semibold">
                {topic.topic}
              </h3>

              <p className="mt-1 text-xs text-muted">
                {topic.subject}
              </p>
            </div>

            <span className="font-semibold">
              {topic.accuracy === null
                ? "—"
                : `${topic.accuracy}%`}
            </span>

          </div>

          <div
            role="progressbar"
            aria-label={`${topic.topic} accuracy`}
            aria-valuenow={topic.accuracy ?? undefined}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2.5 rounded-full
            bg-background overflow-hidden"
          >

            <motion.div
              initial={{
                width: reduceMotion
                  ? `${topic.accuracy ?? 0}%`
                  : 0,
              }}
              animate={{
                width: `${topic.accuracy ?? 0}%`,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
              }}
              className={`h-full rounded-full
              ${colors[topic.status]}`}
            />

          </div>

          <div className="flex justify-between
          gap-3 text-xs text-muted">

            <span>
              {topic.correct}/{topic.attempted} correct
            </span>

            <span>{topic.status}</span>

          </div>

        </div>

      ))}

    </section>
  );
}

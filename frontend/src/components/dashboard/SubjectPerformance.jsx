
import { Target } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const subjectPerformance = [
  { subject: "Computer Science", score: 92 },
  { subject: "Mathematics", score: 85 },
  { subject: "Physics", score: 76 },
  { subject: "Mechanical Engineering", score: 68 },
  { subject: "Chemistry", score: 58 },
];

export default function SubjectPerformance() {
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

      {/* Performance Bars */}

      <div className="space-y-6">

        {subjectPerformance.map((item, index) => (

          <div key={item.subject} className="space-y-3">

            <div className="flex items-center
            justify-between gap-3">

              <span className="text-sm font-medium">
                {item.subject}
              </span>

              <span className="text-sm font-semibold
              text-primary">

                {item.score}%

              </span>

            </div>

            <div
              role="progressbar"
              aria-label={item.subject}
              aria-valuenow={item.score}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-2.5 rounded-full
              bg-background overflow-hidden"
            >

              <motion.div
                initial={{
                  width: reduceMotion
                    ? `${item.score}%`
                    : 0,
                }}
                animate={{
                  width: `${item.score}%`,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  delay: reduceMotion ? 0 : index * 0.15,
                  ease: "easeOut",
                }}
                className={`h-full rounded-full ${
                  item.score >= 80
                    ? "bg-primary"
                    : item.score >= 70
                    ? "bg-amber-400"
                    : "bg-red-400"
                }`}
              />

            </div>

          </div>

        ))}

      </div>

      {/* Learning Insight */}

      <div className="rounded-xl border
      border-primary/20 bg-primary/5 p-4">

        <h3 className="text-sm font-semibold text-primary">
          Learning Insight
        </h3>

        <p className="mt-2 text-xs text-muted
        leading-relaxed">

          Focus on subjects with lower accuracy
          to improve your overall performance.

        </p>

      </div>

      <p className="text-xs text-muted">
        Sample performance data
      </p>

    </section>
  );
}

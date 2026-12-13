
import { BarChart3 } from "lucide-react";

const difficultyColors = {
  Easy: "#4ADE80",
  Medium: "#FACC15",
  Hard: "#F87171",
};

export default function DifficultyPerformance({
  performance = [],
}) {
  return (
    <section className="rounded-2xl border
    border-border bg-surface p-6">

      <div className="flex items-center gap-3">

        <BarChart3
          size={26}
          className="text-primary"
        />

        <h2 className="text-xl font-heading font-bold">
          Difficulty-wise Performance
        </h2>

      </div>

      <p className="mt-2 text-sm text-muted">
        Track your performance across difficulty levels.
      </p>

      <div className="mt-6 grid grid-cols-1
      md:grid-cols-3 gap-5">

        {performance.map((item) => {

          const color =
            difficultyColors[item.difficulty] ||
            "#BEF264";

          const hasAttempts = item.total_attempts > 0;

          const score = item.average_score ?? 0;

          return (

            <article
              key={item.difficulty}
              className="rounded-xl border
              border-border bg-background p-5"
            >

              <div className="flex items-center
              justify-between gap-3">

                <h3
                  className="font-semibold"
                  style={{ color }}
                >
                  {item.difficulty}
                </h3>

                <span className="text-xs text-muted">
                  {item.total_attempts} attempts
                </span>

              </div>

              <h4
                className="mt-5 text-3xl
                font-heading font-bold"
                style={{ color }}
              >
                {hasAttempts ? `${score}%` : "—"}
              </h4>

              <p className="mt-2 text-xs text-muted">
                {hasAttempts
                  ? "Average score"
                  : "No attempts yet"}
              </p>

              <div className="mt-5 h-2 rounded-full
              bg-zinc-800 overflow-hidden">

                <div
                  className="h-full rounded-full
                  transition-all duration-500"
                  style={{
                    backgroundColor: color,
                    width: `${Math.min(
                      100,
                      Math.max(0, score)
                    )}%`,
                  }}
                />

              </div>

            </article>

          );
        })}

      </div>

      {performance.length === 0 && (
        <p className="mt-4 text-sm text-muted">
          Difficulty analytics are not available yet.
        </p>
      )}

    </section>
  );
}



import {
  Target,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function WeakTopicCard({
  topic,
  basePath,
}) {
  return (
    <article className="rounded-2xl border
    border-border bg-surface p-6 space-y-5">

      <div className="flex items-center
      justify-between gap-4">

        <div className="w-12 h-12 rounded-xl
        bg-red-400/10 text-red-400
        flex items-center justify-center">

          <Target size={25} />

        </div>

        <span className="text-2xl
        font-heading font-bold text-red-400">

          {topic.accuracy}%

        </span>

      </div>

      <div>

        <h3 className="text-lg
        font-heading font-semibold">

          {topic.topic}

        </h3>

        <p className="mt-2 text-xs text-muted">
          {topic.subject}
        </p>

      </div>

      <div className="grid grid-cols-2 gap-3">

        <div className="rounded-xl
        bg-background p-4">

          <p className="text-xs text-muted">
            Correct
          </p>

          <p className="mt-2 text-xl
          font-bold text-primary">

            {topic.correct}

          </p>

        </div>

        <div className="rounded-xl
        bg-background p-4">

          <p className="text-xs text-muted">
            Incorrect
          </p>

          <p className="mt-2 text-xl
          font-bold text-red-400">

            {topic.incorrect}

          </p>

        </div>

      </div>

      <div className="flex items-start
      gap-2 text-sm text-muted">

        <BookOpen
          size={18}
          className="text-primary shrink-0"
        />

        Review the underlying concepts and
        practise additional questions.

      </div>

      <Link
        to={`${basePath}/revision`}
        className="flex items-center justify-center
        gap-2 rounded-xl border border-primary/30
        text-primary py-3 text-sm font-semibold
        hover:bg-primary/10 transition-colors"
      >

        Open Revision

        <ArrowUpRight size={18} />

      </Link>

    </article>
  );
}

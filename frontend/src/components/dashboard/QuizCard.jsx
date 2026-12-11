
import { Link } from "react-router-dom";

import {
  BrainCircuit,
  ListChecks,
  ArrowRight,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

export default function QuizCard({
  quiz,
  basePath,
}) {
  const reduceMotion = useReducedMotion();

  const difficultyColors = {
    Easy: "text-primary bg-primary/10",
    Medium: "text-amber-400 bg-amber-400/10",
    Hard: "text-red-400 bg-red-400/10",
  };

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={reduceMotion ? {} : { y: -4 }}
      className="rounded-2xl border border-border
      bg-surface p-6 flex flex-col gap-5
      hover:border-primary/30 transition-colors"
    >

      <div className="flex items-center
      justify-between gap-3">

        <div className="w-14 h-14 rounded-xl
        bg-primary/10 text-primary
        flex items-center justify-center">

          <BrainCircuit size={28} />

        </div>

        <span className={`rounded-lg px-3 py-1.5
        text-xs font-medium
        ${difficultyColors[quiz.difficulty]}`}>

          {quiz.difficulty}

        </span>

      </div>

      <div className="flex-1">

        <h2 className="text-xl font-heading
        font-semibold">

          {quiz.title}

        </h2>

        <p className="mt-2 text-sm text-muted">
          {quiz.subject}
        </p>

      </div>

      <div className="flex items-center gap-2
      text-sm text-muted">

        <ListChecks
          size={18}
          className="text-primary"
        />

        {quiz.questions.length} Questions

      </div>

      <Link
        to={`${basePath}/quizzes/${quiz.id}`}
        className="flex items-center justify-center
        gap-2 rounded-xl bg-primary text-background
        py-3 font-semibold hover:bg-lime-300
        transition-colors"
      >

        Start Quiz

        <ArrowRight size={18} />

      </Link>

    </motion.article>
  );
}

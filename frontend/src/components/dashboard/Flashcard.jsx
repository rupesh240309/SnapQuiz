
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  BrainCircuit,
  Eye,
  RotateCcw,
} from "lucide-react";

const ratings = [
  {
    value: "again",
    label: "Again",
    interval: "10 min",
    color: "border-red-400/30 text-red-400 hover:bg-red-400/10",
  },
  {
    value: "hard",
    label: "Hard",
    interval: "1 day",
    color: "border-amber-400/30 text-amber-400 hover:bg-amber-400/10",
  },
  {
    value: "good",
    label: "Good",
    interval: "3 days",
    color: "border-primary/30 text-primary hover:bg-primary/10",
  },
  {
    value: "easy",
    label: "Easy",
    interval: "7 days",
    color: "border-sky-400/30 text-sky-400 hover:bg-sky-400/10",
  },
];

export default function Flashcard({
  card,
  onRate,
}) {
  const [revealed, setRevealed] = useState(false);

  const reduceMotion = useReducedMotion();

  return (
    <section className="rounded-3xl border
    border-primary/20 bg-surface
    p-6 md:p-10 space-y-8">

      {/* Flashcard Header */}

      <div className="flex flex-wrap
      items-center justify-between gap-3">

        <span className="text-xs text-primary
        font-semibold tracking-widest uppercase">

          {card.subject}

        </span>

        <span className="text-xs text-muted">
          {card.topic}
        </span>

      </div>

      {/* Flashcard Content */}

      <div className="min-h-64 flex
      flex-col items-center justify-center
      text-center gap-6">

        <div className="w-16 h-16
        rounded-2xl bg-primary/10
        text-primary flex items-center
        justify-center">

          <BrainCircuit size={34} />

        </div>

        <h2 className="text-xl md:text-3xl
        font-heading font-semibold">

          {card.question}

        </h2>

        <AnimatePresence>

          {revealed && (

            <motion.div
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{ opacity: 0 }}

              className="w-full rounded-2xl
              border border-primary/20
              bg-primary/5 p-6"
            >

              <p className="text-xs text-primary
              font-semibold mb-3">

                CORRECT ANSWER

              </p>

              <p className="text-foreground
              leading-relaxed">

                {card.answer}

              </p>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

      {/* Reveal Button */}

      {!revealed ? (

        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="w-full flex items-center
          justify-center gap-3 rounded-xl
          bg-primary text-background
          py-4 font-semibold"
        >

          <Eye size={21} />

          Reveal Answer

        </button>

      ) : (

        <div className="space-y-5">

          <p className="text-sm text-muted
          text-center">

            How well did you remember the answer?

          </p>

          <div className="grid grid-cols-2
          md:grid-cols-4 gap-3">

            {ratings.map((rating) => (

              <button
                key={rating.value}
                type="button"
                onClick={() => onRate(rating.value)}

                className={`rounded-xl border
                p-4 transition-colors
                ${rating.color}`}
              >

                <p className="font-semibold">
                  {rating.label}
                </p>

                <p className="mt-2 text-xs">
                  {rating.interval}
                </p>

              </button>

            ))}

          </div>

          <button
            type="button"
            onClick={() => setRevealed(false)}
            className="mx-auto flex items-center
            gap-2 text-sm text-muted"
          >

            <RotateCcw size={16} />

            Hide Answer

          </button>

        </div>

      )}

    </section>
  );
}

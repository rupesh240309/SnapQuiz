
import { Link } from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Sparkles,
  ArrowUpRight,
  FileText,
  BrainCircuit,
} from "lucide-react";

export default function WelcomeBanner({
  basePath = "/dashboard-preview",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 20,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.5,
      }}

      className="relative overflow-hidden
      rounded-3xl border border-primary/20
      bg-gradient-to-br from-primary/10
      via-surface to-background
      p-7 md:p-10"
    >

      {/* Decorative Glow */}
      <div className="absolute top-0
      right-0 w-72 h-72
      bg-primary/10 rounded-full
      blur-3xl pointer-events-none" />

      <div className="relative z-10
      flex items-center justify-between gap-8">

        {/* Text Content */}
        <div className="max-w-xl">

          <div className="inline-flex
          items-center gap-2
          text-xs text-primary
          tracking-widest font-semibold">

            <Sparkles size={16} />

            AI-POWERED LEARNING

          </div>

          <h2 className="mt-4 text-3xl
          md:text-4xl font-heading font-bold
          leading-tight">

            Turn your notes into{" "}

            <span className="text-primary">
              knowledge.
            </span>

          </h2>

          <p className="mt-4 text-muted
          leading-relaxed">

            Upload your study notes and
            transform them into personalized
            quizzes using artificial intelligence.

          </p>

          <Link
            to={`${basePath}/upload`}
            className="mt-7 inline-flex
            items-center gap-2
            bg-primary text-background
            px-6 py-3.5 rounded-xl
            font-semibold hover:bg-lime-300
            transition-colors"
          >

            Upload Notes

            <ArrowUpRight size={19} />

          </Link>

        </div>

        {/* Animated Illustration */}
        <div className="hidden md:flex
        relative w-56 h-56
        shrink-0 items-center justify-center">

          <div className="absolute inset-0
          rounded-full border
          border-dashed border-primary/20" />

          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    y: [0, -12, 0],
                    rotate: [-8, -4, -8],
                  }
            }

            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}

            className="w-28 h-36
            rounded-2xl border border-primary/40
            bg-surface flex flex-col
            items-center justify-center gap-3
            shadow-2xl"
          >

            <FileText
              size={44}
              className="text-primary"
            />

            <span className="text-xs text-muted">
              PDF NOTES
            </span>

          </motion.div>

          <motion.div
            animate={
              reduceMotion
                ? {}
                : { y: [0, 8, 0] }
            }

            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}

            className="absolute bottom-5 right-2
            w-16 h-16 rounded-2xl
            bg-primary text-background
            flex items-center justify-center"
          >

            <BrainCircuit size={32} />

          </motion.div>

        </div>

      </div>

    </motion.section>
  );
}

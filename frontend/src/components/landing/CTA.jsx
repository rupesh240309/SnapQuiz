import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles, ArrowUpRight } from "lucide-react";

const MotionLink = motion.create(Link);
export default function CTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      className="py-20 px-5 scroll-mt-24"
    >
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
        }}
        className="relative max-w-7xl mx-auto
        overflow-hidden rounded-[32px]
        border border-primary/20
        bg-gradient-to-br from-primary/10
        via-surface to-background
        px-6 py-16 md:py-24 text-center"
      >

        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2
          -translate-x-1/2 w-96 h-64
          rounded-full bg-primary/10
          blur-[100px] pointer-events-none"
        />

        <div className="relative">

          <div
            className="inline-flex p-4 rounded-2xl
            bg-primary/10 text-primary"
          >
            <Sparkles size={32} />
          </div>

          <h2
            className="mt-6 text-4xl md:text-6xl
            font-heading font-bold tracking-tight"
          >
            Ready to

            <span className="text-primary">
              {" "}Learn Smarter?
            </span>
          </h2>

          <p
            className="mt-5 max-w-xl mx-auto
            text-muted text-lg leading-relaxed"
          >
            Your notes. Your quizzes. Your progress.
            Discover a more interactive way to learn.
          </p>

          
<MotionLink
  to="/signup"
  whileHover={
    reduceMotion ? {} : { scale: 1.05 }
  }
  whileTap={
    reduceMotion ? {} : { scale: 0.97 }
  }
  className="mt-8 inline-flex
  items-center gap-2 bg-primary
  text-background font-semibold
  px-7 py-4 rounded-xl
  hover:bg-lime-300 transition-colors"
>
  Get Started
  <ArrowUpRight size={20} />
</MotionLink>

          <p className="mt-5 text-xs text-muted">
            Built for students and lifelong learners.
          </p>

        </div>
      </motion.div>
    </section>
  );
}

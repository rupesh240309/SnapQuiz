
import { motion, useReducedMotion } from "motion/react";

import {
  BrainCircuit,
  BookOpen,
  ListChecks,
  ChartNoAxesCombined,
  RefreshCw,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";

const benefits = [
  "Active recall instead of passive reading",
  "Personalized learning experience",
  "Source-based quiz questions",
  "Long-term knowledge retention",
];

const learningLoop = [
  { icon: BookOpen, title: "Study" },
  { icon: ListChecks, title: "Practice" },
  { icon: ChartNoAxesCombined, title: "Analyze" },
  { icon: RefreshCw, title: "Review" },
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 scroll-mt-20"
    >
      <div
        className="max-w-7xl mx-auto px-5
        grid grid-cols-1 lg:grid-cols-2
        items-center gap-16"
      >

        {/* Left Content */}
        <motion.div
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : -30,
          }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >
          <span
            className="text-primary text-xs
            font-semibold tracking-widest"
          >
            WHY SNAPQUIZ?
          </span>

          <h2
            className="mt-5 text-4xl md:text-6xl
            font-heading font-bold tracking-tight"
          >
            Stop Rereading.

            <span className="block text-primary">
              Start Remembering.
            </span>
          </h2>

          <p
            className="mt-6 text-muted
            text-lg leading-relaxed"
          >
            Learning should be about understanding,
            not just memorizing. SnapQuiz is designed
            to turn static study notes into an
            interactive learning experience.
          </p>

          <div className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={20}
                  className="text-primary shrink-0"
                />

                <span className="text-foreground">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Learning Loop */}
        <motion.div
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : 30,
          }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="relative rounded-3xl
          border border-border bg-surface/50
          p-6 md:p-10 overflow-hidden"
        >
          <div
            className="absolute top-0 right-0
            w-48 h-48 bg-primary/10
            blur-[100px] pointer-events-none"
          />

          <div className="relative">

            <BrainCircuit
              size={40}
              className="text-primary"
            />

            <h3
              className="mt-4 text-2xl
              font-heading font-semibold"
            >
              The Learning Loop
            </h3>

            <p className="mt-2 text-sm text-muted">
              Study. Practice. Improve. Repeat.
            </p>

            <div className="mt-8">

              {learningLoop.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div key={step.title}>

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: reduceMotion ? 0 : 15,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        delay: reduceMotion
                          ? 0
                          : index * 0.15,
                        duration: reduceMotion
                          ? 0
                          : 0.4,
                      }}
                      className="flex items-center
                      gap-4 rounded-xl border
                      border-border bg-background
                      p-4 hover:border-primary/40
                      transition-colors"
                    >
                      <div
                        className="p-3 rounded-lg
                        bg-primary/10 text-primary"
                      >
                        <Icon size={22} />
                      </div>

                      <span className="font-medium">
                        {step.title}
                      </span>

                      <span
                        className="ml-auto
                        text-xs text-muted"
                      >
                        0{index + 1}
                      </span>

                    </motion.div>

                    {index < learningLoop.length - 1 && (
                      <div
                        className="flex justify-center
                        py-2 text-muted"
                      >
                        <ArrowDown size={18} />
                      </div>
                    )}

                  </div>
                );
              })}

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

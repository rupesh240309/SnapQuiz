
import { motion, useReducedMotion } from "motion/react";

import {
  FileUp,
  BrainCircuit,
  ListChecks,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FileUp,
    title: "Upload Your Notes",
    description:
      "Upload your study notes, textbooks, or scanned PDF documents.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Let AI Process",
    description:
      "AI extracts important concepts and generates relevant quiz questions.",
  },
  {
    number: "03",
    icon: ListChecks,
    title: "Take Your Quiz",
    description:
      "Test your understanding through interactive quizzes and source-based answers.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Learn & Improve",
    description:
      "Identify weak topics and strengthen your knowledge with spaced repetition.",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden
      py-24 md:py-32 scroll-mt-20"
    >

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2
        -translate-x-1/2 -translate-y-1/2
        w-[600px] h-[400px] rounded-full
        bg-primary/5 blur-[140px]
        pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5">

        {/* Section Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="max-w-3xl mx-auto
          text-center mb-16"
        >

          <span
            className="text-primary text-xs
            font-semibold tracking-widest"
          >
            SIMPLE. SMART. EFFECTIVE.
          </span>

          <h2
            className="mt-5 text-4xl md:text-6xl
            font-heading font-bold tracking-tight"
          >
            From Notes to

            <span className="block text-primary">
              Knowledge.
            </span>
          </h2>

          <p
            className="mt-5 text-muted
            md:text-lg leading-relaxed"
          >
            Four simple steps to transform the
            way you study and remember information.
          </p>

        </motion.div>

        {/* Workflow Container */}
        <div className="relative">

          {/* Desktop Connecting Line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: reduceMotion ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
            }}
            className="hidden lg:block absolute
            top-9 left-[12.5%] right-[12.5%]
            h-px bg-primary/40 origin-left"
          />

          {/* Workflow Cards */}
          <div
            className="relative grid grid-cols-1
            md:grid-cols-2 lg:grid-cols-4 gap-6"
          >

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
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
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion
                      ? 0
                      : index * 0.15,
                  }}
                  className="group flex flex-col
                  items-center"
                >

                  {/* Step Icon */}
                  <div
                    className="relative z-10 flex
                    items-center justify-center
                    w-[72px] h-[72px] rounded-2xl
                    bg-background border
                    border-primary/40 text-primary
                    group-hover:bg-primary
                    group-hover:text-background
                    transition-colors duration-300"
                  >
                    <Icon size={30} />
                  </div>

                  {/* Step Card */}
                  <div
                    className="relative mt-6 w-full
                    flex-1 rounded-3xl
                    border border-border
                    bg-surface/50 p-6
                    hover:border-primary/40
                    transition-colors duration-300"
                  >

                    <div
                      className="flex items-center
                      justify-between"
                    >
                      <span
                        className="text-primary
                        text-xs font-semibold
                        tracking-widest"
                      >
                        STEP {step.number}
                      </span>

                      <ArrowUpRight
                        size={18}
                        className="text-muted
                        group-hover:text-primary
                        transition-colors"
                      />
                    </div>

                    <h3
                      className="mt-5 text-xl
                      font-heading font-semibold"
                    >
                      {step.title}
                    </h3>

                    <p
                      className="mt-3 text-sm
                      text-muted leading-relaxed"
                    >
                      {step.description}
                    </p>

                  </div>

                </motion.article>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}

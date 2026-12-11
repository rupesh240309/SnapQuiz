
import { motion, useReducedMotion } from "motion/react";

import {
  BrainCircuit,
  FileUp,
  ChartNoAxesCombined,
  CalendarClock,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Sparkles,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

export default function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="relative py-24 md:py-32 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5">

        {/* Section Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto
          text-center mb-16"
        >
          <span
            className="text-primary text-xs
            font-semibold tracking-widest"
          >
            BUILT FOR SMARTER LEARNING
          </span>

          <h2
            className="mt-5 text-4xl md:text-6xl
            font-heading font-bold tracking-tight"
          >
            Everything You Need to

            <span className="block text-primary">
              Learn Smarter.
            </span>
          </h2>

          <p
            className="mt-5 text-muted
            leading-relaxed md:text-lg"
          >
            Transform passive reading into active
            learning with intelligent study tools.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div
          className="grid grid-cols-1
          md:grid-cols-2 lg:grid-cols-3 gap-5"
        >

          {/* AI Quiz Generation */}
          <FeatureCard
            icon={BrainCircuit}
            title="AI Quiz Generation"
            description="Transform your study notes into meaningful questions and interactive quizzes."
            className="md:col-span-2"
          >
            <div
              className="rounded-2xl border
              border-border bg-background p-5"
            >
              <div
                className="flex items-center
                justify-between"
              >
                <span className="text-xs text-primary">
                  SAMPLE QUESTION
                </span>

                <Sparkles
                  size={18}
                  className="text-primary"
                />
              </div>

              <h4 className="mt-4 font-medium">
                What is an operating system?
              </h4>

              <div className="mt-4 space-y-2">
                {[
                  "Hardware",
                  "System Software",
                  "Database",
                  "Compiler",
                ].map((option, index) => (
                  <div
                    key={option}
                    className={`
                      flex items-center
                      justify-between p-3
                      rounded-lg border text-sm
                      ${
                        index === 1
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : "border-border bg-surface text-muted"
                      }
                    `}
                  >
                    {option}

                    {index === 1 && (
                      <CheckCircle2 size={17} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FeatureCard>

          {/* Smart PDF Upload */}
          <FeatureCard
            icon={FileUp}
            title="Smart PDF Upload"
            description="Extract useful study material from regular and scanned PDF documents."
            delay={0.1}
          >
            <div
              className="flex flex-col items-center
              justify-center rounded-2xl
              border border-dashed border-border
              bg-background p-8"
            >
              <motion.div
                animate={
                  reduceMotion
                    ? { y: 0 }
                    : { y: [0, -6, 0] }
                }
                transition={{
                  duration: 3,
                  repeat: reduceMotion ? 0 : Infinity,
                }}
              >
                <FileText
                  size={48}
                  className="text-primary"
                />
              </motion.div>

              <p className="mt-4 text-sm font-medium">
                study-notes.pdf
              </p>

              <span className="mt-2 text-xs text-muted">
                Document extraction preview
              </span>
            </div>
          </FeatureCard>

          {/* Weak Topic Analytics */}
          <FeatureCard
            icon={ChartNoAxesCombined}
            title="Weak Topic Analytics"
            description="Identify knowledge gaps and focus on topics that need improvement."
            delay={0.15}
          >
            <div
              className="flex items-end justify-between
              gap-2 h-36 p-4 rounded-xl bg-background"
            >
              {[35, 60, 45, 75, 55, 85, 95].map(
                (height, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      height: reduceMotion
                        ? `${height}%`
                        : 0,
                    }}
                    whileInView={{
                      height: `${height}%`,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.6,
                      delay: reduceMotion ? 0 : index * 0.08,
                    }}
                    className="flex-1 rounded-t-md
                    bg-primary/70"
                  />
                )
              )}
            </div>

            <p className="mt-3 text-xs text-muted">
              Sample learning performance
            </p>
          </FeatureCard>

          {/* Spaced Repetition */}
          <FeatureCard
            icon={CalendarClock}
            title="Spaced Repetition"
            description="Review concepts at planned intervals to strengthen long-term memory."
            delay={0.2}
          >
            <div className="space-y-3">
              {[
                ["Day 1", "First Review"],
                ["Day 3", "Second Review"],
                ["Day 7", "Reinforcement"],
              ].map(([day, label]) => (
                <div
                  key={day}
                  className="flex items-center
                  justify-between rounded-xl
                  border border-border
                  bg-background p-3"
                >
                  <span className="text-primary text-sm">
                    {day}
                  </span>

                  <span className="text-xs text-muted">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </FeatureCard>

          {/* Source References */}
          <FeatureCard
            icon={ShieldCheck}
            title="Source References"
            description="Trace generated answers back to the original study material."
            delay={0.25}
          >
            <div
              className="rounded-xl border
              border-border bg-background p-4"
            >
              <div className="flex items-center gap-2">
                <FileText
                  size={16}
                  className="text-primary"
                />

                <span className="text-xs text-muted">
                  Example source — Page 04
                </span>
              </div>

              <p
                className="mt-4 text-sm text-muted
                leading-relaxed"
              >
                An operating system is system software
                that manages computer hardware and
                software resources.
              </p>

              <div
                className="mt-4 p-2 rounded-lg
                bg-primary/10 text-primary text-xs"
              >
                Sample source reference
              </div>
            </div>
          </FeatureCard>

        </div>
      </div>
    </section>
  );
}

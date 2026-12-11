
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  Play,
  Sparkles,
  FileText,
  BrainCircuit,
  ChartNoAxesCombined,
} from "lucide-react";

import Scene from "../three/Scene";

const features = [
  {
    icon: FileText,
    title: "Smart PDF Upload",
    description: "Turn study notes into learning material.",
  },
  {
    icon: BrainCircuit,
    title: "AI Quiz Generation",
    description: "Generate questions from your notes.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Track Your Progress",
    description: "Identify weak topics and improve.",
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-36 pb-16"
    >

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        top-0 left-1/2 -translate-x-1/2
        w-[700px] h-[500px]
        bg-primary/5 blur-[140px] rounded-full"
      />

      <div className="relative max-w-7xl mx-auto px-5">

        {/* Hero Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{
            staggerChildren: reduceMotion ? 0 : 0.15,
          }}
          className="max-w-4xl mx-auto text-center"
        >

          {/* AI Badge */}
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2
            px-4 py-2 rounded-full border
            border-primary/20 bg-primary/5
            text-primary text-xs sm:text-sm"
          >
            <Sparkles size={15} />
            AI-Powered Learning Platform
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={fadeUp}
            className="mt-7 font-heading font-bold
            text-4xl sm:text-5xl md:text-6xl
            lg:text-7xl tracking-tight leading-[1.1]"
          >
            Turn Your Notes Into

            <span className="block text-primary">
              Intelligent Quizzes.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl mx-auto
            text-muted text-base md:text-lg
            leading-relaxed"
          >
            Upload your study notes, generate
            AI-powered quizzes, identify your weak
            topics, and build lasting knowledge
            through personalized learning.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap
            justify-center items-center gap-4"
          >

            <motion.a
              href="#get-started"
              whileHover={
                reduceMotion ? {} : { scale: 1.04 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.97 }
              }
              className="inline-flex items-center gap-2
              bg-primary text-background font-semibold
              px-6 py-3.5 rounded-xl
              hover:bg-lime-300 transition-colors"
            >
              Get Started
              <ArrowUpRight size={18} />
            </motion.a>

            <motion.a
              href="#how-it-works"
              whileHover={
                reduceMotion ? {} : { scale: 1.04 }
              }
              whileTap={
                reduceMotion ? {} : { scale: 0.97 }
              }
              className="inline-flex items-center gap-2
              border border-border bg-surface/50
              text-foreground px-6 py-3.5
              rounded-xl hover:border-primary/40
              transition-colors"
            >
              <Play size={16} />
              How It Works
            </motion.a>

          </motion.div>

        </motion.div>

        {/* Existing 3D Converter */}
        <motion.div
          id="converter-preview"
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.3,
          }}
          className="relative mt-6 scroll-mt-28"
        >
          <Scene />
        </motion.div>

        {/* Feature Highlights */}
        <div
          id="feature-highlights"
          className="grid grid-cols-1 md:grid-cols-3
          gap-5 border-t border-border pt-8
          scroll-mt-28"
        >

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex items-start gap-4
                p-5 rounded-2xl border border-border
                bg-surface/30"
              >

                <div
                  className="p-3 rounded-xl
                  bg-primary/10 text-primary"
                >
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {feature.title}
                  </h3>

                  <p
                    className="mt-1 text-sm
                    text-muted leading-relaxed"
                  >
                    {feature.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

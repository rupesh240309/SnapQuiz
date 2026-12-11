
import { motion, useReducedMotion } from "motion/react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  children,
  className = "",
  delay = 0,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion ? 0 : delay,
      }}
      className={`
        group relative overflow-hidden
        rounded-3xl border border-border
        bg-surface/50 p-6 md:p-8
        hover:border-primary/40
        transition-colors duration-300
        ${className}
      `}
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20
        w-48 h-48 rounded-full
        bg-primary/10 blur-[80px]
        opacity-0 group-hover:opacity-100
        transition-opacity duration-500
        pointer-events-none"
      />

      <div className="relative">

        {/* Feature Icon */}
        <div
          className="inline-flex p-3 rounded-xl
          bg-primary/10 text-primary"
        >
          <Icon size={26} />
        </div>

        {/* Feature Title */}
        <h3
          className="mt-5 text-xl md:text-2xl
          font-heading font-semibold"
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className="mt-3 text-sm md:text-base
          text-muted leading-relaxed"
        >
          {description}
        </p>

        {/* Custom Feature Preview */}
        <div className="mt-6">
          {children}
        </div>

      </div>
    </motion.article>
  );
}

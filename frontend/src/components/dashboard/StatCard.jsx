
import { useEffect, useState } from "react";

import {
  motion,
  animate,
  useReducedMotion,
} from "motion/react";

import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  suffix = "",
  description,
  icon: Icon,
  index = 0,
}) {
  const reduceMotion = useReducedMotion();

  const [count, setCount] = useState(
    reduceMotion ? value : 0
  );

  useEffect(() => {
    if (reduceMotion) {
      setCount(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.2,
      delay: index * 0.12,
      ease: "easeOut",

      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [value, index, reduceMotion]);

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 20,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : index * 0.1,
      }}

      whileHover={
        reduceMotion ? {} : { y: -5 }
      }

      className="relative overflow-hidden
      rounded-2xl border border-border
      bg-surface p-6
      hover:border-primary/40
      transition-colors"
    >

      {/* Background Glow */}
      <div className="absolute -top-16
      -right-16 w-40 h-40
      rounded-full bg-primary/5
      blur-3xl pointer-events-none" />

      {/* Icon */}
      <div className="flex items-center
      justify-between mb-6">

        <div className="w-12 h-12
        rounded-xl bg-primary/10
        text-primary flex items-center
        justify-center">

          <Icon size={24} />

        </div>

        <ArrowUpRight
          size={19}
          className="text-muted"
        />

      </div>

      {/* Title */}
      <p className="text-sm text-muted">
        {title}
      </p>

      {/* Animated Value */}
      <h2 className="mt-2 text-3xl
      font-heading font-bold tabular-nums">

        {count}{suffix}

      </h2>

      {/* Description */}
      <p className="mt-3 text-xs text-primary">
        {description}
      </p>

    </motion.article>
  );
}

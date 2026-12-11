
import { useState } from "react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  TrendingUp,
  ChartNoAxesCombined,
} from "lucide-react";

import { motion, useReducedMotion } from "motion/react";

import {
  weeklyProgress,
  monthlyProgress,
} from "../../data/analyticsData";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border
    border-border bg-surface p-4 shadow-xl">

      <p className="text-sm text-muted">
        {label}
      </p>

      <p className="mt-2 text-primary
      font-semibold">
        Score: {payload[0].value}%
      </p>

    </div>
  );
}

export default function LearningProgress() {
  const [period, setPeriod] = useState("weekly");
  const reduceMotion = useReducedMotion();

  const data = period === "weekly"
    ? weeklyProgress
    : monthlyProgress;

  const latestScore = data[data.length - 1].score;

  const improvement =
    latestScore - data[0].score;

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

      className="rounded-2xl border
      border-border bg-surface p-5 md:p-6
      min-w-0"
    >

      {/* Chart Header */}
      <div className="flex flex-wrap
      items-start justify-between gap-4">

        <div>

          <div className="flex items-center gap-2">

            <ChartNoAxesCombined
              size={21}
              className="text-primary"
            />

            <h2 className="text-xl
            font-heading font-bold">
              Learning Progress
            </h2>

          </div>

          <p className="mt-2 text-sm text-muted">
            Your quiz performance over time
          </p>

        </div>

        {/* Period Selector */}
        <div className="flex gap-1
        rounded-xl border border-border
        bg-background p-1">

          {["weekly", "monthly"].map((item) => (

            <button
              key={item}
              type="button"
              aria-pressed={period === item}
              onClick={() => setPeriod(item)}

              className={`px-3 py-2 rounded-lg
              text-xs font-medium capitalize
              transition-colors
              ${
                period === item
                  ? "bg-primary text-background"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

      </div>

      {/* Performance Summary */}
      <div className="mt-6 flex flex-wrap
      items-center gap-4">

        <span className="text-4xl
        font-heading font-bold">
          {latestScore}%
        </span>

        <span className="flex items-center
        gap-1 text-primary text-xs">

          <TrendingUp size={17} />

          +{improvement} percentage points

        </span>

      </div>

      {/* Chart */}
      <div className="mt-6 h-72 w-full">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >

            <defs>

              <linearGradient
                id="scoreGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="#BEF264"
                  stopOpacity={0.3}
                />

                <stop
                  offset="100%"
                  stopColor="#BEF264"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="#27272A"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="#A1A1AA"
              tickLine={false}
              axisLine={false}
              fontSize={12}
            />

            <YAxis
              domain={[0, 100]}
              stroke="#A1A1AA"
              tickLine={false}
              axisLine={false}
              fontSize={12}
              tickFormatter={(value) => `${value}%`}
            />

            <Tooltip
              content={<CustomTooltip />}
            />

            <Area
              type="monotone"
              dataKey="score"
              stroke="#BEF264"
              strokeWidth={3}
              fill="url(#scoreGradient)"
              isAnimationActive={!reduceMotion}
              animationDuration={1000}
              activeDot={{
                r: 6,
                fill: "#BEF264",
                stroke: "#09090B",
                strokeWidth: 2,
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </motion.section>
  );
}


import { useState } from "react";

import {
  useLocation,
  Link,
} from "react-router-dom";

import {
  Target,
  BrainCircuit,
  TrendingUp,
  ListChecks,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import TopicPerformance from
  "../../components/dashboard/TopicPerformance";

import WeakTopicCard from
  "../../components/dashboard/WeakTopicCard";

import {
  performanceData,
  performanceHistory,
} from "../../data/performanceData";

import {
  analyzeTopics,
  getWeakTopics,
  getOverallStats,
} from "../../utils/learningAnalytics";

export default function Analytics() {
  const [subject, setSubject] = useState("all");

  const { pathname } = useLocation();

  const basePath = pathname.startsWith(
    "/dashboard-preview"
  )
    ? "/dashboard-preview"
    : "/dashboard";

  const subjects = [
    ...new Set(
      performanceData.map((topic) => topic.subject)
    ),
  ];

  const filteredData = performanceData.filter(
    (topic) =>
      subject === "all" ||
      topic.subject === subject
  );

  const topics = analyzeTopics(filteredData);

  const weakTopics = getWeakTopics(filteredData);

  const stats = getOverallStats(filteredData);

  const statCards = [
    {
      title: "Overall Accuracy",
      value: stats.accuracy === null
        ? "—"
        : `${stats.accuracy}%`,
      icon: Target,
    },
    {
      title: "Questions Attempted",
      value: stats.attempted,
      icon: ListChecks,
    },
    {
      title: "Strong Topics",
      value: stats.strongTopics,
      icon: TrendingUp,
    },
    {
      title: "Weak Topics",
      value: stats.weakTopics,
      icon: BrainCircuit,
    },
  ];

  return (
    <section className="space-y-8">

      {/* Page Header */}

      <div className="flex flex-wrap
      items-center justify-between gap-5">

        <div>

          <div className="flex items-center
          gap-2 text-primary text-xs
          font-semibold tracking-widest">

            <BrainCircuit size={18} />

            LEARNING INTELLIGENCE

          </div>

          <h1 className="mt-4 text-3xl md:text-4xl
          font-heading font-bold">

            Performance Analytics

          </h1>

          <p className="mt-3 text-muted">

            Understand your strengths and
            improve your weak topics.

          </p>

          <p className="mt-2 text-xs text-muted">
            Demo performance data
          </p>

        </div>

        <select
          aria-label="Filter analytics by subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="rounded-xl border border-border
          bg-surface px-5 py-3 text-sm outline-none
          focus:border-primary"
        >

          <option value="all">
            All Subjects
          </option>

          {subjects.map((item) => (

            <option key={item} value={item}>
              {item}
            </option>

          ))}

        </select>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1
      sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {statCards.map((item) => {
          const Icon = item.icon;

          return (

            <article
              key={item.title}
              className="rounded-2xl border
              border-border bg-surface p-6"
            >

              <div className="w-12 h-12
              rounded-xl bg-primary/10
              text-primary flex items-center
              justify-center">

                <Icon size={25} />

              </div>

              <p className="mt-5 text-sm text-muted">
                {item.title}
              </p>

              <h2 className="mt-2 text-3xl
              font-heading font-bold">

                {item.value}

              </h2>

            </article>

          );
        })}

      </div>

      {/* Performance Trend */}

      <section className="rounded-2xl border
      border-border bg-surface p-6">

        <h2 className="text-xl
        font-heading font-bold">

          Learning Progress

        </h2>

        <p className="mt-2 text-sm text-muted">
          Sample weekly accuracy across all subjects.
        </p>

        <div className="mt-8 h-72 w-full">

          <ResponsiveContainer width="100%" height="100%">

            <AreaChart data={performanceHistory}>

              <defs>
                <linearGradient
                  id="accuracyGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >

                  <stop
                    offset="5%"
                    stopColor="#BEF264"
                    stopOpacity={0.35}
                  />

                  <stop
                    offset="95%"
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
              />

              <YAxis
                domain={[0, 100]}
                stroke="#A1A1AA"
                tickFormatter={(value) => `${value}%`}
                tickLine={false}
                axisLine={false}
              />

              <Tooltip
                formatter={(value) => [
                  `${value}%`,
                  "Accuracy",
                ]}
                contentStyle={{
                  backgroundColor: "#18181B",
                  border: "1px solid #27272A",
                  borderRadius: "12px",
                  color: "#FAFAFA",
                }}
              />

              <Area
                type="monotone"
                dataKey="accuracy"
                stroke="#BEF264"
                strokeWidth={3}
                fill="url(#accuracyGradient)"
                isAnimationActive={false}
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

      </section>

      {/* Topic Performance */}

      <TopicPerformance topics={topics} />

      {/* Weak Topics */}

      <section className="space-y-5">

        <div>

          <h2 className="text-2xl
          font-heading font-bold">

            Topics Needing Attention

          </h2>

          <p className="mt-2 text-sm text-muted">

            Focus on topics where additional
            practice may help.

          </p>

        </div>

        {weakTopics.length > 0 ? (

          <div className="grid grid-cols-1
          md:grid-cols-2 xl:grid-cols-3 gap-5">

            {weakTopics.map((topic) => (

              <WeakTopicCard
                key={topic.id}
                topic={topic}
                basePath={basePath}
              />

            ))}

          </div>

        ) : (

          <div className="rounded-2xl border
          border-border bg-surface p-8 text-center">

            <CheckCircle2
              size={42}
              className="mx-auto text-primary"
            />

            <h3 className="mt-4 font-heading
            text-xl font-semibold">

              No weak topics identified

            </h3>

            <p className="mt-2 text-sm text-muted">

              Based on the available performance data.

            </p>

          </div>

        )}

      </section>

      {/* Learning Recommendations */}

      <section className="rounded-2xl border
      border-primary/20 bg-primary/5 p-6 md:p-8">

        <div className="flex items-center gap-3">

          <Lightbulb
            size={28}
            className="text-primary"
          />

          <h2 className="text-xl
          font-heading font-bold">

            Learning Recommendations

          </h2>

        </div>

        <div className="mt-5 space-y-3
        text-sm text-muted leading-relaxed">

          {weakTopics.length > 0 ? (

            <>
              <p>
                Prioritize {weakTopics[0].topic},
                where your current sample accuracy
                is {weakTopics[0].accuracy}%.
              </p>

              <p>
                Review the concepts, complete your
                scheduled flashcards and attempt
                another practice quiz.
              </p>
            </>

          ) : (

            <p>
              Continue practising regularly and
              collect more performance data.
            </p>

          )}

        </div>

        <Link
          to={`${basePath}/revision`}
          className="mt-6 inline-flex items-center
          gap-2 rounded-xl bg-primary
          text-background px-6 py-3 font-semibold"
        >

          Start Revision

          <ArrowRight size={18} />

        </Link>

      </section>

      <p className="text-xs text-muted text-center">

        Analytics are based on sample data.
        Live quiz history and AI recommendations
        are not connected yet.

      </p>

    </section>
  );
}

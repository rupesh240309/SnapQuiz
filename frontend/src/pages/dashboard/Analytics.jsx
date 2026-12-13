
import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";

import {
  Target,
  BrainCircuit,
  TrendingUp,
  ListChecks,
  Trophy,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  XCircle,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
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

import { getAnalytics } from "../../services/quizService";
import DifficultyPerformance from "../../components/dashboard/DifficultyPerformance";
import SubjectPerformance from "../../components/dashboard/SubjectPerformance";

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const { pathname } = useLocation();

  const isPreview = pathname.startsWith(
    "/dashboard-preview"
  );

  useEffect(() => {
    let active = true;

    if (isPreview) {
      setAnalytics(null);
      setLoading(false);
      setError("");
      return;
    }

    async function loadAnalytics() {
      try {
        setLoading(true);
        setError("");

        const response = await getAnalytics();

        if (!response.success || !response.analytics) {
          throw new Error("Invalid analytics response");
        }

        if (active) {
          setAnalytics(response.analytics);
        }
      } catch (err) {
        if (active) {
          setAnalytics(null);

          const detail = err.response?.data?.detail;

          setError(
            typeof detail === "string"
              ? detail
              : "Unable to load performance analytics."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAnalytics();

    return () => {
      active = false;
    };
  }, [isPreview, refreshKey]);

  const statCards = [
    {
      title: "Total Attempts",
      value: analytics?.total_attempts ?? 0,
      icon: BrainCircuit,
    },
    {
      title: "Average Score",
      value: `${analytics?.average_score ?? 0}%`,
      icon: TrendingUp,
    },
    {
      title: "Best Score",
      value: `${analytics?.best_score ?? 0}%`,
      icon: Trophy,
    },
    {
      title: "Overall Accuracy",
      value: `${analytics?.overall_accuracy ?? 0}%`,
      icon: Target,
    },
  ];

  const chartData = (
    analytics?.performance_trend || []
  ).map((attempt, index) => ({
    name: `A${index + 1}`,
    score: Number(attempt.score),
    date: new Date(
      attempt.completed_at
    ).toLocaleString("en-IN"),
  }));

  return (
    <section className="space-y-8">

      {/* Page Header */}

      <div className="flex flex-wrap items-center
      justify-between gap-5">

        <div>

          <div className="flex items-center gap-2
          text-primary text-xs font-semibold
          tracking-widest">

            <BrainCircuit size={18} />

            LEARNING INTELLIGENCE

          </div>

          <h1 className="mt-4 text-3xl md:text-4xl
          font-heading font-bold">

            Performance Analytics

          </h1>

          <p className="mt-3 text-muted">

            Track your quiz performance and
            monitor your learning progress.

          </p>

        </div>

        {!isPreview && (
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              setRefreshKey((previous) => previous + 1)
            }
            className="flex items-center gap-2
            rounded-xl border border-border
            bg-surface px-5 py-3 text-sm
            hover:border-primary/50
            disabled:opacity-50"
          >

            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />

            Refresh

          </button>
        )}

      </div>

      {/* Preview State */}

      {isPreview ? (

        <div className="rounded-2xl border
        border-border bg-surface p-10 text-center">

          <BrainCircuit
            size={42}
            className="mx-auto text-primary"
          />

          <h2 className="mt-4 text-xl font-heading">
            Sign in to view your analytics
          </h2>

        </div>

      ) : loading ? (

        /* Loading State */

        <div className="flex items-center
        justify-center gap-3 py-20 text-muted">

          <LoaderCircle
            size={30}
            className="animate-spin text-primary"
          />

          Loading performance analytics...

        </div>

      ) : error ? (

        /* Error State */

        <div className="rounded-2xl border
        border-red-500/20 bg-red-500/10 p-6">

          <div className="flex items-center
          gap-3 text-red-400">

            <AlertCircle size={22} />

            {error}

          </div>

          <button
            type="button"
            onClick={() =>
              setRefreshKey((previous) => previous + 1)
            }
            className="mt-4 text-primary"
          >
            Try Again
          </button>

        </div>

      ) : !analytics || analytics.total_attempts === 0 ? (

        /* Empty State */

        <div className="rounded-2xl border
        border-border bg-surface p-12 text-center">

          <BrainCircuit
            size={48}
            className="mx-auto text-primary"
          />

          <h2 className="mt-5 text-xl
          font-heading font-bold">

            No performance data yet

          </h2>

          <p className="mt-3 text-muted">

            Complete your first quiz to start
            tracking your progress.

          </p>

          <Link
            to="/dashboard/quizzes"
            className="mt-6 inline-flex items-center
            gap-2 rounded-xl bg-primary px-6
            py-3 font-semibold text-black"
          >

            Start Practising

            <ArrowRight size={18} />

          </Link>

        </div>

      ) : (

        <>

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

          {/* Answer Statistics */}

          <div className="grid grid-cols-1
          md:grid-cols-3 gap-5">

            <article className="rounded-2xl border
            border-border bg-surface p-6">

              <ListChecks
                size={26}
                className="text-primary"
              />

              <p className="mt-4 text-sm text-muted">
                Questions Attempted
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                {analytics.total_questions}
              </h2>

            </article>

            <article className="rounded-2xl border
            border-border bg-surface p-6">

              <CheckCircle2
                size={26}
                className="text-green-400"
              />

              <p className="mt-4 text-sm text-muted">
                Correct Answers
              </p>

              <h2 className="mt-2 text-3xl
              font-bold text-green-400">

                {analytics.correct_answers}

              </h2>

            </article>

            <article className="rounded-2xl border
            border-border bg-surface p-6">

              <XCircle
                size={26}
                className="text-red-400"
              />

              <p className="mt-4 text-sm text-muted">
                Incorrect Answers
              </p>

              <h2 className="mt-2 text-3xl
              font-bold text-red-400">

                {analytics.incorrect_answers}

              </h2>

            </article>

          </div>

          {/* Performance Trend */}

          <section className="rounded-2xl border
          border-border bg-surface p-6">

            <h2 className="text-xl
            font-heading font-bold">

              Learning Progress

            </h2>

            <p className="mt-2 text-sm text-muted">

              Scores from your latest 30 quiz attempts.

            </p>

            <div className="mt-8 h-72 w-full min-w-0">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <AreaChart data={chartData}>

                  <defs>

                    <linearGradient
                      id="scoreGradient"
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
                    dataKey="name"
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
                      "Score",
                    ]}
                    labelFormatter={(label, payload) =>
                      payload?.[0]?.payload?.date || label
                    }
                    contentStyle={{
                      backgroundColor: "#18181B",
                      border: "1px solid #27272A",
                      borderRadius: "12px",
                      color: "#FAFAFA",
                    }}
                  />

                  <Area
                    type="linear"
                    dataKey="score"
                    stroke="#BEF264"
                    strokeWidth={3}
                    fill="url(#scoreGradient)"
                    dot={{ r: 4, fill: "#BEF264" }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={false}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </section>

          {/* Difficulty-wise Performance */}

          <DifficultyPerformance
          performance={analytics.difficulty_performance ?? []}
          />
        
          <SubjectPerformance
            performance={analytics.subject_performance ?? []}
          />

          {/* Answer Accuracy */}

          <section className="rounded-2xl border
          border-border bg-surface p-6">

            <h2 className="text-xl
            font-heading font-bold">

              Answer Accuracy

            </h2>

            <div className="mt-6 flex
            items-center justify-between">

              <span className="text-muted">
                Overall Accuracy
              </span>

              <span className="font-bold text-primary">

                {analytics.overall_accuracy}%

              </span>

            </div>

            <div className="mt-3 h-3
            rounded-full bg-zinc-800 overflow-hidden">

              <div
                className="h-full rounded-full
                bg-primary transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(0, analytics.overall_accuracy)
                  )}%`,
                }}
              />

            </div>

          </section>

          {/* Topic Analysis Placeholder */}

          <section className="rounded-2xl border
          border-border bg-surface p-6">

            <h2 className="text-xl
            font-heading font-bold">

              Topic Performance

            </h2>

            <p className="mt-3 text-sm text-muted">

              Detailed subject and topic-wise
              analytics are not connected yet.

            </p>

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

            <p className="mt-5 text-sm
            text-muted leading-relaxed">

              Review incorrect answers and their
              explanations. Practise regularly to
              improve your understanding.

            </p>

            <Link
              to="/dashboard/quizzes"
              className="mt-6 inline-flex items-center
              gap-2 rounded-xl bg-primary
              text-black px-6 py-3 font-semibold"
            >

              Practise More

              <ArrowRight size={18} />

            </Link>

          </section>

          <p className="text-xs text-muted text-center">

            Statistics are calculated from your
            saved quiz attempts.

          </p>

        </>

      )}

    </section>
  );
}

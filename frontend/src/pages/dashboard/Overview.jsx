
import { Sparkles, LoaderCircle, AlertCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import StatCard from "../../components/dashboard/StatCard";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import LearningProgress from "../../components/dashboard/LearningProgress";
import SubjectPerformance from "../../components/dashboard/SubjectPerformance";

import { useAuth } from "../../context/AuthContext";
import { dashboardStats } from "../../data/dashboardStats";
import { getAnalytics } from "../../services/quizService";

export default function Overview() {

  const { pathname } = useLocation();
  const { user } = useAuth();

  // Preview mode

  const preview = pathname.startsWith(
    "/dashboard-preview"
  );

  const basePath = preview
    ? "/dashboard-preview"
    : "/dashboard";

  // Analytics states

  const [analytics, setAnalytics] = useState(null);

  const [analyticsLoading, setAnalyticsLoading] =
    useState(true);

  const [analyticsError, setAnalyticsError] =
    useState("");

  // Fetch analytics from backend

  useEffect(() => {

    let active = true;

    if (preview || !user) {

      setAnalytics(null);
      setAnalyticsLoading(false);
      setAnalyticsError("");

      return;
    }

    async function loadAnalytics() {

      setAnalyticsLoading(true);
      setAnalyticsError("");
      setAnalytics(null);

      try {

        const response = await getAnalytics();

        if (!response.success || !response.analytics) {

          throw new Error(
            "Invalid analytics response"
          );

        }

        if (active) {

          setAnalytics(response.analytics);

        }

      } catch (error) {

        if (active) {

          setAnalyticsError(
            "Unable to load learning analytics."
          );

        }

        console.error(
          "Analytics request failed:",
          error.message
        );

      } finally {

        if (active) {

          setAnalyticsLoading(false);

        }

      }

    }

    loadAnalytics();

    return () => {

      active = false;

    };

  }, [user, preview]);

  // Get user's first name

  const firstName =
    user?.user_metadata?.full_name
      ?.trim()
      .split(/\s+/)[0] ||
    user?.email?.split("@")[0] ||
    "Student";

  return (

    <section className="space-y-8">

      {/* Welcome Section */}

      <div>

        <div className="flex items-center
        gap-2 text-primary text-xs
        font-semibold tracking-widest">

          <Sparkles size={17} />

          YOUR LEARNING WORKSPACE

        </div>

        <h1 className="mt-4 text-3xl
        md:text-4xl font-heading font-bold">

          Welcome back, {firstName}.

        </h1>

        <p className="mt-3 text-muted">

          Track your progress and turn
          knowledge into confidence.

        </p>

        <p className="mt-2 text-xs text-muted">

          Statistics cards currently display
          sample data.

        </p>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1
      sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {dashboardStats.map((stat, index) => (

          <StatCard
            key={stat.id}
            {...stat}
            index={index}
          />

        ))}

      </div>

      {/* Upload Banner */}

      <WelcomeBanner basePath={basePath} />

      {/* Learning Analytics */}

      <div className="grid grid-cols-1
      xl:grid-cols-[1.5fr_1fr] gap-6">

        {/* Learning Progress */}

        <LearningProgress />

        {/* Subject Performance */}

        {preview ? (

          <div className="rounded-2xl border
          border-border bg-surface p-6">

            <h2 className="text-xl
            font-heading font-bold">

              Subject Performance

            </h2>

            <p className="mt-3 text-sm text-muted">

              Sign in and complete quizzes to
              view your subject performance.

            </p>

          </div>

        ) : analyticsLoading ? (

          <div className="rounded-2xl border
          border-border bg-surface p-6">

            <div className="flex items-center
            justify-center gap-3 py-12">

              <LoaderCircle
                size={24}
                className="animate-spin text-primary"
              />

              <p className="text-sm text-muted">

                Loading subject performance...

              </p>

            </div>

          </div>

        ) : analyticsError ? (

          <div className="rounded-2xl border
          border-border bg-surface p-6">

            <div className="flex items-center
            gap-3 text-red-400">

              <AlertCircle size={22} />

              <p className="text-sm">

                {analyticsError}

              </p>

            </div>

          </div>

        ) : (

          <SubjectPerformance
            performance={
              analytics?.subject_performance ?? []
            }
          />

        )}

      </div>

    </section>

  );

}

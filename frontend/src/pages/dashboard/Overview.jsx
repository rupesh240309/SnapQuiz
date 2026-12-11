
import { Sparkles } from "lucide-react";
import { useLocation } from "react-router-dom";

import StatCard from "../../components/dashboard/StatCard";

import WelcomeBanner from "../../components/dashboard/WelcomeBanner";

import LearningProgress from "../../components/dashboard/LearningProgress";
import SubjectPerformance from "../../components/dashboard/SubjectPerformance";
import { useAuth } from "../../context/AuthContext";
import {
  dashboardStats,
} from "../../data/dashboardStats";

import { useEffect } from "react";
import { verifyBackendAuth } from "../../services/authService";
export default function Overview() {
  const { pathname } = useLocation();

  const preview = pathname.startsWith(
    "/dashboard-preview"
  );

  const basePath = preview
    ? "/dashboard-preview"
    : "/dashboard";

  const { user } = useAuth();
  useEffect(() => {
  if (!user) return;

  async function testBackendAuth() {
    try {
      const result = await verifyBackendAuth();

      console.log(
        "Backend Authentication:",
        result.authenticated
      );
    } catch (error) {
      console.error(
        "Backend Authentication Failed:",
        error.response?.data?.detail || error.message
      );
    }
  }

  testBackendAuth();
}, [user]);

  const firstName =
    user?.user_metadata?.full_name?.trim().split(/\s+/)[0] ||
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
          Sample statistics — demo data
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

  <LearningProgress />

  <SubjectPerformance />

</div>

    </section>
  );
}

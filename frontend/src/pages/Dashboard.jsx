
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const {
    user,
    loading,
    isAuthenticated,
    logout,
  } = useAuth();

  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");

    try {
      await logout();

      navigate("/login", { replace: true });
    } catch {
      setError("Logout failed. Please try again.");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background
      text-primary flex items-center justify-center">

        Loading session...

      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background
    text-foreground flex items-center
    justify-center px-6">

      <div className="w-full max-w-lg
      bg-surface border border-border
      rounded-2xl p-8 space-y-6">

        <h1 className="text-3xl font-heading
        font-bold text-primary">

          Student Dashboard

        </h1>

        <p className="text-muted">
          Authentication System Test
        </p>

        <div className="space-y-3">

          <p>
            Status:{" "}
            <span className="text-primary">
              {isAuthenticated
                ? "Authenticated"
                : "Not Authenticated"}
            </span>
          </p>

          <p>
            Name:{" "}
            {user?.user_metadata?.full_name
              || "Guest"}
          </p>

          <p className="break-all">
            Email: {user?.email || "Not available"}
          </p>

        </div>

        {error && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}

        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="w-full bg-primary
            text-background font-semibold
            rounded-xl py-3"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="block text-center
            bg-primary text-background
            rounded-xl py-3 font-semibold"
          >
            Login
          </Link>
        )}

        <Link
          to="/"
          className="block text-center text-muted"
        >
          Back to Home
        </Link>

      </div>

    </main>
  );
}

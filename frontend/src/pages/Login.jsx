
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Zap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { supabase } from "../services/supabase";

const benefits = [
  "Intelligent quiz generation",
  "Personalized learning experience",
  "Track your learning progress",
];

export default function Login() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Authentication Logic
  async function handleLogin(event) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      const { data, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (authError) {
        setError(authError.message);
        return;
      }

      if (data.session) {
        navigate("/dashboard", { replace: true });
      } else {
        setError("Unable to establish a login session.");
      }

    } catch {
      setError(
        "Unable to connect. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      className="min-h-screen bg-background
      text-foreground grid grid-cols-1 lg:grid-cols-2"
    >

      {/* Left Branding Panel */}
      <div
        className="hidden lg:flex relative
        overflow-hidden flex-col justify-center
        p-16 xl:p-24 bg-surface/50
        border-r border-border"
      >

        <div
          aria-hidden="true"
          className="absolute top-1/4 left-1/4
          w-96 h-96 rounded-full bg-primary/10
          blur-[150px] pointer-events-none"
        />

        <motion.div
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : -25,
          }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="relative"
        >

          {/* Brand */}
          <Link
            to="/"
            className="inline-flex items-center gap-3"
          >
            <div
              className="p-3 rounded-xl
              bg-primary text-background"
            >
              <Zap size={28} fill="currentColor" />
            </div>

            <span
              className="text-3xl font-heading font-bold"
            >
              SnapQuiz
            </span>
          </Link>

          <h1
            className="mt-12 text-5xl xl:text-6xl
            font-heading font-bold leading-tight"
          >
            Your Journey to

            <span className="block text-primary">
              Smarter Learning.
            </span>
          </h1>

          <p
            className="mt-6 text-lg text-muted
            leading-relaxed max-w-lg"
          >
            Transform your study notes into intelligent
            quizzes and build lasting knowledge.
          </p>

          {/* Animated AI Icon */}
          <div
            className="relative w-48 h-48
            flex items-center justify-center my-10"
          >

            <motion.div
              animate={{
                rotate: reduceMotion ? 0 : 360,
              }}
              transition={{
                duration: 20,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full
              border border-dashed border-primary/40"
            />

            <motion.div
              animate={{
                rotate: reduceMotion ? 0 : -360,
              }}
              transition={{
                duration: 15,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "linear",
              }}
              className="absolute inset-4 rounded-full
              border border-primary/20"
            />

            <div
              className="p-7 rounded-3xl
              bg-primary/10 text-primary
              border border-primary/20"
            >
              <BrainCircuit size={60} />
            </div>

          </div>

          {/* Benefits */}
          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={19}
                  className="text-primary shrink-0"
                />

                <span className="text-muted">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

        </motion.div>
      </div>

      {/* Right Login Panel */}
      <div
        className="flex items-center justify-center
        px-6 py-12 sm:px-12"
      >

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="w-full max-w-md"
        >

          <Link
            to="/"
            className="inline-flex items-center gap-2
            text-sm text-muted hover:text-primary
            transition-colors"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          {/* Mobile Brand */}
          <div
            className="lg:hidden flex items-center
            gap-2 mt-8 text-primary"
          >
            <Zap size={26} fill="currentColor" />

            <span className="font-heading font-bold text-xl">
              SnapQuiz
            </span>
          </div>

          {/* Heading */}
          <h2
            className="mt-10 text-4xl
            font-heading font-bold"
          >
            Welcome back.
          </h2>

          <p className="mt-3 text-muted">
            Sign in to continue your learning journey.
          </p>

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3
              rounded-xl border border-red-500/30
              bg-red-500/10 p-4 text-red-400 text-sm"
            >
              <AlertCircle size={19} className="shrink-0" />
              {error}
            </div>
          )}

          {/* Login Form */}
          <form
            onSubmit={handleLogin}
            className="mt-8 space-y-6"
          >

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium"
              >
                Email address
              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-muted"
                />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  required
                  className="w-full rounded-xl
                  border border-border bg-surface/50
                  py-4 pl-12 pr-4 outline-none
                  focus:border-primary
                  transition-colors"
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium"
              >
                Password
              </label>

              <div className="relative">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-muted"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  required
                  className="w-full rounded-xl
                  border border-border bg-surface/50
                  py-4 pl-12 pr-12 outline-none
                  focus:border-primary
                  transition-colors"
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2
                  -translate-y-1/2 text-muted
                  hover:text-primary"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>

              </div>
            </div>

            <div className="flex justify-end">
                <Link
                    to="/forgot-password"
                    className="text-sm text-primary hover:underline"
                >
                    Forgot password?
                </Link>
            </div>
            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={
                reduceMotion ? {} : { scale: 0.98 }
              }
              className="w-full flex items-center
              justify-center gap-3 rounded-xl
              bg-primary text-background
              py-4 font-semibold
              hover:bg-lime-300 transition-colors
              disabled:opacity-50
              disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="motion-safe:animate-spin"
                  />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>

          </form>

          {/* Signup Link */}
          <p className="mt-8 text-center text-sm text-muted">
            New to SnapQuiz?{" "}

            <Link
              to="/signup"
              className="text-primary font-semibold
              hover:underline"
            >
              Create account
            </Link>
          </p>

        </motion.div>
      </div>

    </main>
  );
}


import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  Mail,
  ArrowLeft,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { supabase } from "../services/supabase";

export default function ForgotPassword() {
  const reduceMotion = useReducedMotion();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleResetRequest(event) {
    event.preventDefault();

    if (loading || success) return;

    setLoading(true);
    setError("");

    try {
      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo:
              `${window.location.origin}/reset-password`,
          }
        );

      if (resetError) {
        console.error("Password reset error:", resetError);

        setError(resetError.message);

        return;
    }

      setSuccess(
        "If an account exists for this email, you will receive a password reset link."
      );

    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background
    text-foreground flex items-center
    justify-center px-6 py-12">

      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 20,
        }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.5,
        }}
        className="w-full max-w-md
        rounded-3xl border border-border
        bg-surface/50 p-8 md:p-10"
      >

        <div className="w-16 h-16 mx-auto
        rounded-2xl bg-primary/10
        text-primary flex items-center
        justify-center">

          <Mail size={30} />

        </div>

        <h1 className="mt-6 text-3xl
        font-heading font-bold text-center">
          Forgot password?
        </h1>

        <p className="mt-3 text-sm
        text-muted text-center leading-relaxed">
          Enter your registered email address
          to receive a password reset link.
        </p>

        {error && (
          <div role="alert"
            className="mt-6 flex items-start
            gap-2 bg-red-500/10 text-red-400
            border border-red-500/30
            rounded-xl p-4 text-sm">

            <AlertCircle size={18}
              className="shrink-0" />

            {error}

          </div>
        )}

        {success && (
          <div role="status"
            className="mt-6 flex items-start
            gap-2 bg-primary/10 text-primary
            border border-primary/30
            rounded-xl p-4 text-sm">

            <CheckCircle2 size={18}
              className="shrink-0" />

            {success}

          </div>
        )}

        <form
          onSubmit={handleResetRequest}
          className="mt-8 space-y-5"
        >

          <div>
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="you@example.com"
              required
              className="w-full rounded-xl
              border border-border bg-background
              px-4 py-4 outline-none
              focus:border-primary transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading || Boolean(success)}
            className="w-full flex items-center
            justify-center gap-2 rounded-xl
            bg-primary text-background
            font-semibold py-4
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
                Sending link...
              </>
            ) : (
              "Send Reset Link"
            )}

          </button>

        </form>

        <Link
          to="/login"
          className="mt-7 flex items-center
          justify-center gap-2 text-sm
          text-muted hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to Login
        </Link>

      </motion.div>

    </main>
  );
}


import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Lock,
  Eye,
  EyeOff,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { supabase } from "../services/supabase";
import { useAuth } from "../context/AuthContext";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { session, loading: sessionLoading } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.hash.slice(1)
    );

    if (params.get("error")) {
      setError(
        "This recovery link is invalid or expired."
      );
    }
  }, []);

  async function handleResetPassword(event) {
    event.preventDefault();

    if (loading || !session) return;

    setError("");

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error: updateError } =
        await supabase.auth.updateUser({
          password,
        });

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setPassword("");
      setConfirmPassword("");

      const { error: logoutError } =
        await supabase.auth.signOut();

      if (logoutError) {
        setError(
          "Password updated, but logout failed. Please sign out manually."
        );
        return;
      }

      navigate("/login", { replace: true });

    } catch {
      setError("Unable to update password.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    `w-full rounded-xl border border-border
    bg-background px-4 py-4 outline-none
    focus:border-primary transition-colors`;

  if (sessionLoading) {
    return (
      <div className="min-h-screen bg-background
      flex items-center justify-center">

        <LoaderCircle
          size={36}
          className="text-primary motion-safe:animate-spin"
        />

      </div>
    );
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-background
      text-foreground flex items-center
      justify-center px-6">

        <div className="max-w-md text-center space-y-5">

          <AlertCircle
            size={42}
            className="text-red-400 mx-auto"
          />

          <h1 className="text-3xl font-heading font-bold">
            Invalid or expired link
          </h1>

          <p className="text-muted">
            Please request a new password reset link.
          </p>

          <Link
            to="/forgot-password"
            className="inline-block bg-primary
            text-background px-6 py-3
            rounded-xl font-semibold"
          >
            Request New Link
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background
    text-foreground flex items-center
    justify-center px-6 py-12">

      <div className="w-full max-w-md
      rounded-3xl border border-border
      bg-surface/50 p-8 md:p-10">

        <div className="w-16 h-16 mx-auto
        rounded-2xl bg-primary/10
        text-primary flex items-center
        justify-center">

          <Lock size={30} />

        </div>

        <h1 className="mt-6 text-3xl
        font-heading font-bold text-center">
          Reset password
        </h1>

        <p className="mt-3 text-sm
        text-muted text-center">
          Create a new secure password.
        </p>

        {error && (
          <p role="alert"
            className="mt-6 rounded-xl p-4
            bg-red-500/10 text-red-400 text-sm">
            {error}
          </p>
        )}

        <form
          onSubmit={handleResetPassword}
          className="mt-8 space-y-5"
        >

          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium"
            >
              New password
            </label>

            <div className="relative">

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                minLength={8}
                required
                placeholder="Minimum 8 characters"
                className={`${inputClass} pr-12`}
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
                -translate-y-1/2 text-muted"
              >
                {showPassword
                  ? <EyeOff size={19} />
                  : <Eye size={19} />}
              </button>

            </div>
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block mb-2 text-sm font-medium"
            >
              Confirm password
            </label>

            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              required
              placeholder="Re-enter password"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center
            justify-center gap-2 bg-primary
            text-background rounded-xl py-4
            font-semibold hover:bg-lime-300
            disabled:opacity-50"
          >
            {loading ? (
              <>
                <LoaderCircle
                  size={20}
                  className="motion-safe:animate-spin"
                />
                Updating...
              </>
            ) : (
              "Update Password"
            )}
          </button>

        </form>

      </div>

    </main>
  );
}

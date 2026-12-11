
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  ChevronDown,
  LogOut,
  Settings,
  UserRound,
  LoaderCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../../context/AuthContext";

export default function DashboardHeader({
  setMobileOpen,
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const fullName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Student";

  const email = user?.email || "";

  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((name) => name.charAt(0))
    .join("")
    .toUpperCase();

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      setError("Unable to logout. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-30 h-20
      border-b border-border bg-background/90
      backdrop-blur-xl px-5 md:px-8
      flex items-center justify-between">

      {/* Left Section */}

      <div className="flex items-center gap-4">

        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
          className="lg:hidden text-muted
          hover:text-foreground"
        >
          <Menu size={24} />
        </button>

        <div>
          <h2 className="font-heading font-semibold
            text-lg">
            Student Workspace
          </h2>

          <p className="text-xs text-muted">
            Learn. Practice. Improve.
          </p>
        </div>

      </div>

      {/* Right Section */}

      <div className="flex items-center gap-4">

        <button
          disabled
          title="Notifications coming soon"
          aria-label="Notifications coming soon"
          className="hidden sm:flex p-3 rounded-xl
          border border-border text-muted opacity-60"
        >
          <Bell size={20} />
        </button>

        {/* User Profile */}

        <div className="relative">

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle profile menu"
            className="flex items-center gap-3
            rounded-xl p-2 hover:bg-surface
            transition-colors"
          >

            <div className="w-10 h-10 rounded-full
              bg-primary text-background
              flex items-center justify-center
              font-bold">

              {initials}

            </div>

            <div className="hidden md:block text-left">

              <p className="text-sm font-semibold">
                {fullName}
              </p>

              <p className="text-xs text-muted">
                Student
              </p>

            </div>

            <ChevronDown
              size={16}
              className={`text-muted transition-transform
                ${menuOpen ? "rotate-180" : ""}`}
            />

          </button>

          {/* Dropdown Menu */}

          <AnimatePresence>

            {menuOpen && (

              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-3
                w-64 rounded-2xl bg-surface
                border border-border shadow-xl
                overflow-hidden"
              >

                <div className="p-4 border-b
                  border-border">

                  <p className="font-semibold">
                    {fullName}
                  </p>

                  <p className="text-xs text-muted
                    mt-1 break-all">
                    {email}
                  </p>

                </div>

                <div className="p-2 space-y-1">

                  <button
                    onClick={() => {
                      navigate("/dashboard/settings");
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center
                    gap-3 p-3 rounded-xl text-sm
                    hover:bg-background"
                  >
                    <UserRound size={18} />
                    My Profile
                  </button>

                  <button
                    onClick={() => {
                      navigate("/dashboard/settings");
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center
                    gap-3 p-3 rounded-xl text-sm
                    hover:bg-background"
                  >
                    <Settings size={18} />
                    Settings
                  </button>

                </div>

                <div className="border-t
                  border-border p-2">

                  <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="w-full flex items-center
                    gap-3 p-3 rounded-xl text-sm
                    text-red-400 hover:bg-red-500/10
                    disabled:opacity-50"
                  >

                    {loggingOut ? (
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                    ) : (
                      <LogOut size={18} />
                    )}

                    {loggingOut
                      ? "Logging out..."
                      : "Logout"}

                  </button>

                  {error && (
                    <p role="alert"
                      className="p-2 text-xs text-red-400">
                      {error}
                    </p>
                  )}

                </div>

              </motion.div>

            )}

          </AnimatePresence>

        </div>

      </div>

    </header>
  );
}

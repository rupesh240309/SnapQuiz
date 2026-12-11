
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Zap,
  Menu,
  X,
  ArrowUpRight,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "How it works", href: "#how-it-works" },
  { name: "About", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const {
    user,
    loading,
    isAuthenticated,
    logout,
  } = useAuth();

  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const userName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Student";

  const initial = userName.charAt(0).toUpperCase();

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      await logout();
      setMenuOpen(false);
      navigate("/login", { replace: true });
    } catch {
      setError("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <motion.header
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : -20,
      }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
      }}
      className="fixed top-0 left-0 right-0
      z-50 px-4 py-4"
    >

      <nav
        className="max-w-7xl mx-auto
        rounded-2xl border border-border
        bg-zinc-900/70 backdrop-blur-xl
        px-5 py-3"
      >

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2"
          >
            <div
              className="bg-primary text-background
              p-2 rounded-lg"
            >
              <Zap size={22} fill="currentColor" />
            </div>

            <span
              className="text-xl font-heading
              font-bold text-foreground"
            >
              SnapQuiz
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-muted
                hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Desktop Authentication */}
          <div className="hidden lg:flex items-center gap-4">

            {loading ? (
              <span className="text-sm text-muted">
                Loading...
              </span>
            ) : isAuthenticated ? (

              <>
                {/* Dashboard Button */}
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2
                  bg-primary text-background
                  px-4 py-2.5 rounded-xl
                  text-sm font-semibold
                  hover:bg-lime-300 transition-colors"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>

                {/* User Avatar */}
                <div
                  title={userName}
                  className="w-10 h-10 rounded-full
                  bg-primary/10 border border-primary/30
                  flex items-center justify-center
                  text-primary font-bold"
                >
                  {initial}
                </div>

                {/* Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  aria-label="Logout"
                  title="Logout"
                  className="p-2 text-muted
                  hover:text-red-400
                  transition-colors disabled:opacity-50"
                >
                  <LogOut size={20} />
                </button>
              </>

            ) : (

              <>
                <Link
                  to="/login"
                  className="text-sm text-foreground
                  hover:text-primary transition-colors"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="flex items-center gap-2
                  bg-primary text-background
                  px-5 py-2.5 rounded-xl
                  text-sm font-semibold
                  hover:bg-lime-300 transition-colors"
                >
                  Get Started
                  <ArrowUpRight size={17} />
                </Link>
              </>

            )}

          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-foreground p-2"
          >
            {menuOpen ? (
              <X size={26} />
            ) : (
              <Menu size={26} />
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>

          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{
                opacity: 0,
                height: reduceMotion ? "auto" : 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: reduceMotion ? "auto" : 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="lg:hidden overflow-hidden"
            >

              <div
                className="flex flex-col gap-4
                mt-5 pt-5 border-t border-border"
              >

                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-muted
                    hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                ))}

                <div className="border-t border-border pt-4">

                  {loading ? (

                    <p className="text-muted text-sm">
                      Loading session...
                    </p>

                  ) : isAuthenticated ? (

                    <div className="space-y-4">

                      {/* User Profile */}
                      <div className="flex items-center gap-3">

                        <div
                          className="w-10 h-10 rounded-full
                          bg-primary/10 text-primary
                          flex items-center justify-center"
                        >
                          <UserRound size={20} />
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold truncate">
                            {userName}
                          </p>

                          <p className="text-xs text-muted truncate">
                            {user?.email}
                          </p>
                        </div>

                      </div>

                      <Link
                        to="/dashboard"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center
                        justify-center gap-2
                        bg-primary text-background
                        rounded-xl py-3 font-semibold"
                      >
                        <LayoutDashboard size={18} />
                        Dashboard
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="w-full flex items-center
                        justify-center gap-2
                        border border-red-500/30
                        text-red-400 rounded-xl py-3
                        disabled:opacity-50"
                      >
                        <LogOut size={18} />
                        {loggingOut ? "Logging out..." : "Logout"}
                      </button>

                    </div>

                  ) : (

                    <div className="space-y-3">

                      <Link
                        to="/login"
                        onClick={() => setMenuOpen(false)}
                        className="block text-center
                        border border-border
                        rounded-xl py-3"
                      >
                        Login
                      </Link>

                      <Link
                        to="/signup"
                        onClick={() => setMenuOpen(false)}
                        className="block text-center
                        bg-primary text-background
                        rounded-xl py-3 font-semibold"
                      >
                        Get Started
                      </Link>

                    </div>

                  )}

                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

        {error && (
          <p role="alert" className="mt-3 text-sm text-red-400">
            {error}
          </p>
        )}

      </nav>

    </motion.header>
  );
}

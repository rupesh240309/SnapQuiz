
import { Link, NavLink } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Zap,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowLeft,
} from "lucide-react";

import {
  dashboardNavigation,
} from "../../data/dashboardNavigation";

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  basePath,
}) {
  const reduceMotion = useReducedMotion();

  function renderNavigation(compact = false) {
    return (
      <nav
        aria-label="Dashboard navigation"
        className="flex-1 space-y-2 overflow-y-auto"
      >
        {!compact && (
          <p className="px-3 mb-4 text-xs
          font-semibold tracking-widest text-muted">
            WORKSPACE
          </p>
        )}

        {dashboardNavigation.map((item) => {
          const Icon = item.icon;

          const destination = item.path
            ? `${basePath}/${item.path}`
            : basePath;

          return (
            <NavLink
              key={item.name}
              to={destination}
              end={!item.path}
              aria-label={item.name}
              title={compact ? item.name : undefined}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3
                rounded-xl px-3 py-3
                text-sm font-medium
                transition-colors
                ${compact ? "justify-center" : ""}
                ${
                  isActive
                    ? "bg-primary text-background"
                    : "text-muted hover:text-foreground hover:bg-white/5"
                }`
              }
            >
              <Icon size={21} className="shrink-0" />

              {!compact && (
                <span className="whitespace-nowrap">
                  {item.name}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>
    );
  }

  return (
    <>
      {/* Desktop Sidebar */}

      <motion.aside
        initial={false}
        animate={{
          width: collapsed ? 80 : 260,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.25,
        }}
        className="hidden lg:flex h-dvh
        sticky top-0 shrink-0 flex-col
        bg-[#111113] border-r border-border
        p-4 overflow-hidden"
      >

        <div className="flex items-center gap-3
        mb-10">

          <Link
            to="/"
            aria-label="SnapQuiz home"
            className="flex items-center gap-3"
          >
            <div className="bg-primary
            text-background p-2 rounded-xl">

              <Zap size={24} fill="currentColor" />

            </div>

            {!collapsed && (
              <span className="text-xl
              font-heading font-bold">
                SnapQuiz
              </span>
            )}
          </Link>

        </div>

        {renderNavigation(collapsed)}

        <div className="border-t border-border
        pt-4 space-y-3">

          <Link
            to="/"
            aria-label="Back to home"
            className={`flex items-center gap-3
            text-muted hover:text-primary
            rounded-xl p-3
            ${collapsed ? "justify-center" : ""}`}
          >
            <ArrowLeft size={20} />

            {!collapsed && <span>Back to Home</span>}

          </Link>

          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={
              collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
            }
            className="w-full flex items-center
            justify-center rounded-xl
            border border-border p-3
            text-muted hover:text-primary"
          >

            {collapsed
              ? <PanelLeftOpen size={21} />
              : <PanelLeftClose size={21} />}

          </button>

        </div>

      </motion.aside>

      {/* Mobile Sidebar */}

      <AnimatePresence>

        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40
              bg-black/60 lg:hidden"
            />

            <motion.aside
              initial={{
                x: reduceMotion ? 0 : "-100%",
              }}
              animate={{ x: 0 }}
              exit={{
                x: reduceMotion ? 0 : "-100%",
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="fixed inset-y-0 left-0
              z-50 w-72 max-w-[85vw] lg:hidden
              flex flex-col bg-[#111113]
              border-r border-border p-5"
            >

              <div className="flex items-center
              justify-between mb-10">

                <Link
                  to="/"
                  className="flex items-center gap-2"
                >
                  <Zap
                    size={28}
                    className="text-primary"
                  />

                  <span className="text-xl
                  font-heading font-bold">
                    SnapQuiz
                  </span>
                </Link>

                <button
                  type="button"
                  aria-label="Close sidebar"
                  onClick={() => setMobileOpen(false)}
                  className="text-muted"
                >
                  <X size={24} />
                </button>

              </div>

              {renderNavigation()}

              <Link
                to="/"
                className="flex items-center gap-3
                text-muted border-t
                border-border pt-5"
              >
                <ArrowLeft size={20} />
                Back to Home
              </Link>

            </motion.aside>
          </>
        )}

      </AnimatePresence>
    </>
  );
}

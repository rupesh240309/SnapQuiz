
import {
  FileText,
  BrainCircuit,
  CalendarDays,
  Trash2,
  ArrowUpRight,
  LoaderCircle,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

const statusConfig = {
  pending: {
    label: "Pending",
    style: "bg-yellow-500/10 text-yellow-400",
  },
  processing: {
    label: "Processing",
    style: "bg-blue-500/10 text-blue-400",
  },
  processed: {
    label: "Processed",
    style: "bg-primary/10 text-primary",
  },
  failed: {
    label: "Failed",
    style: "bg-red-500/10 text-red-400",
  },
};


export default function NoteCard({
  note,
  view,
  onDelete,
  onView,
  isDeleting = false,
}) {
  const reduceMotion = useReducedMotion();

const status = statusConfig[note.status] || {
  label: "Unknown",
  style: "bg-zinc-500/10 text-zinc-400",
};

  return (
    <motion.article
      layout={!reduceMotion}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      whileHover={
        reduceMotion ? {} : { y: -3 }
      }
      className={`rounded-2xl border
      border-border bg-surface p-5
      hover:border-primary/30
      transition-colors
      ${
        view === "list"
          ? "flex flex-wrap items-center gap-5"
          : "flex flex-col gap-5"
      }`}
    >

      {/* PDF Icon */}

      <div className="flex items-center
      justify-between gap-4">

        <div className="w-14 h-14
        rounded-xl bg-primary/10
        text-primary flex items-center
        justify-center shrink-0">

          <FileText size={28} />

        </div>

        <button
          type="button"
          aria-label={`Delete ${note.title}`}
          onClick={() => onDelete(note)}
          disabled={isDeleting}
          className="p-2 rounded-lg text-muted
          hover:bg-red-500/10
          hover:text-red-400 transition-colors"
        >

          {isDeleting ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <Trash2 size={18} />
          )}

        </button>

      </div>

      {/* Document Information */}

      <div className="flex-1 min-w-0">

        <h3 className="text-lg
        font-heading font-semibold break-words">

          {note.title}

        </h3>
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${status.style}`}
        >
          {status.label}
        </span>

        <p className="mt-2 text-xs text-primary">

          {note.subject}

        </p>

        <p className="mt-3 text-xs text-muted">

          {note.pages} pages · {note.size}

        </p>

      </div>

      {/* Document Metadata */}

      <div className="space-y-3 text-xs text-muted">

        <div className="flex items-center gap-2">

          <BrainCircuit
            size={17}
            className="text-primary"
          />

          {note.questions == null
            ? "Not generated yet"
            : `${note.questions} Questions`}

        </div>

        <div className="flex items-center gap-2">

          <CalendarDays size={17} />

          {new Date(note.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}

        </div>

      </div>

      {/* View Button */}

      <button
        type="button"
        onClick={() => onView(note)}
        className="flex items-center
        justify-center gap-2
        rounded-xl border border-border
        px-4 py-3 text-sm text-primary
        hover:bg-primary/10 transition-colors"
      >

        View Details

        <ArrowUpRight size={17} />

      </button>

    </motion.article>
  );
}

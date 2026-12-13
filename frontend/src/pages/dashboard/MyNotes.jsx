
import { useState, useEffect, useRef } from "react";
import { LoaderCircle, AlertCircle } from "lucide-react";
import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  Search,
  Plus,
  LayoutGrid,
  List,
  Files,
  X,
  Sparkles,
} from "lucide-react";

import { AnimatePresence } from "motion/react";

import NoteCard from "../../components/dashboard/NoteCard";


import {
  getNotes,
  getNoteViewUrl,
  deleteNote,
  processNote,
} from "../../services/notesService";


import { generateQuiz } from "../../services/quizService";

import { subjects } from "../../data/subjects";

export default function MyNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("grid");
  const [selectedNote, setSelectedNote] = useState(null);
  const [openingPdf, setOpeningPdf] = useState(false);
  const [processingNote, setProcessingNote] = useState(null);
  const [deletingNote, setDeletingNote] = useState(null);
  const detailsRef = useRef(null);
  const [questionCount, setQuestionCount] = useState(1);
  const [difficulty, setDifficulty] = useState("medium");
  const [generatingQuiz, setGeneratingQuiz] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState(null);
  const generationLock = useRef(false);

  useEffect(() => {
  if (selectedNote && detailsRef.current) {
    detailsRef.current.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}, [selectedNote]);

useEffect(() => {
  let active = true;

  async function fetchNotes() {
    try {
      setLoading(true);
      setError("");

      const data = await getNotes();

      const formattedNotes = data.map((note) => ({
        ...note,
        pages: note.page_count,
        size: `${(note.file_size / (1024 * 1024)).toFixed(2)} MB`,
        date: note.created_at,
        questions: null,
        status: note.status,
      }));

      if (active) {
        setNotes(formattedNotes);
      }

    } catch (err) {
      if (active) {
        setError("Unable to load your notes.");
      }
    } finally {
      if (active) {
        setLoading(false);
      }
    }
  }

  fetchNotes();

  return () => {
    active = false;
  };
}, []);
  const { pathname } = useLocation();

  const basePath = pathname.startsWith(
    "/dashboard-preview"
  )
    ? "/dashboard-preview"
    : "/dashboard";

  // Search and Filter

  const filteredNotes = notes
    .filter((note) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        note.title.toLowerCase().includes(query) ||
        note.subject.toLowerCase().includes(query);

      const matchesSubject =
        subject === "all" ||
        note.subject === subject;

      return matchesSearch && matchesSubject;
    })
    .sort((a, b) => {
      if (sort === "name") {
        return a.title.localeCompare(b.title);
      }

      if (sort === "oldest") {
        return a.date.localeCompare(b.date);
      }

      return b.date.localeCompare(a.date);
    });

  // Delete Note

 
async function handleDelete(note) {
  if (deletingNote) return;

  const confirmed = window.confirm(
    `Permanently delete "${note.title}"? This action cannot be undone.`
  );

  if (!confirmed) return;

  try {
    setDeletingNote(note.id);

    const result = await deleteNote(note.id);

    if (!result.success) {
      throw new Error("Deletion failed");
    }

    setNotes((previousNotes) =>
      previousNotes.filter((item) => item.id !== note.id)
    );

    if (selectedNote?.id === note.id) {
      setSelectedNote(null);
    }

    if (result.storage_deleted === false) {
      alert("Note removed, but PDF storage cleanup is pending.");
    } else {
      alert("Note deleted successfully.");
    }

  } catch (error) {
    alert(
      error.response?.data?.detail ||
      "Unable to delete note. Please try again."
    );

  } finally {
    setDeletingNote(null);
  }
}



async function handleProcessNote(note) {
  if (processingNote !== null) return;

  try {
    setProcessingNote(note.id);

    await processNote(note.id);

    const data = await getNotes();

    const formattedNotes = data.map((item) => ({
      ...item,
      pages: item.page_count,
      size: `${(item.file_size / (1024 * 1024)).toFixed(2)} MB`,
      date: item.created_at,
      questions: null,
      status: item.status,
    }));

    setNotes(formattedNotes);

    setSelectedNote((previous) =>
      previous
        ? formattedNotes.find(
            (item) => item.id === previous.id
          ) || null
        : null
    );

    alert("PDF processed successfully.");

  } catch (error) {
    console.error("PDF processing failed:", error);

    const detail = error.response?.data?.detail;

    let message = "Unable to process PDF. Please try again.";

    if (typeof detail === "string") {
      message = detail;
    } else if (typeof detail?.message === "string") {
      message = detail.message;
    } else if (error.code === "ECONNABORTED") {
      message = "Processing timed out. Refresh My Notes to check the status.";
    }

    alert(message);

  } finally {
    setProcessingNote(null);
  }
}

  

async function handleGenerateQuiz(note) {
  if (generationLock.current || note.status !== "processed") return;
  generationLock.current = true;
  setGeneratingQuiz(note.id);
  setQuizFeedback(null);

  try {
    const result = await generateQuiz({
      noteId: note.id,
      title: `${note.title} Quiz`.slice(0, 150),
      questionCount,
      difficulty,
    });
    if (!result.success) throw new Error("Quiz generation failed");
    setQuizFeedback({
      noteId: note.id,
      success: true,
      message: `${result.total_questions} question(s) saved.${result.generation_mode === "mock" ? " Mock test quiz only." : ""}`,
    });
  } catch (error) {
    const detail = error.response?.data?.detail;
    setQuizFeedback({
      noteId: note.id,
      success: false,
      message: typeof detail === "string" ? detail :
        error.code === "ECONNABORTED" ? "Request timed out. Check saved quizzes before retrying." :
        "Unable to generate quiz. Please try again.",
    });
  } finally {
    generationLock.current = false;
    setGeneratingQuiz(null);
  }
}

async function handleViewPdf(note) {
  if (openingPdf) return;

  const pdfWindow = window.open("about:blank", "_blank");

  if (!pdfWindow) {
    alert("Please allow pop-ups to view the PDF.");
    return;
  }

  pdfWindow.opener = null;

  try {
    setOpeningPdf(true);

    const url = await getNoteViewUrl(note.id);

    pdfWindow.location.href = url;

  } catch {
    pdfWindow.close();
    alert("Unable to open PDF. Please try again.");

  } finally {
    setOpeningPdf(false);
  }
}

if (loading) {
  return (
    <div className="flex min-h-[400px] flex-col
    items-center justify-center gap-4">

      <LoaderCircle
        size={40}
        className="animate-spin text-primary"
      />

      <p className="text-muted">
        Loading your notes...
      </p>

    </div>
  );
}

if (error) {
  return (
    <div className="flex min-h-[400px] flex-col
    items-center justify-center gap-4">

      <AlertCircle
        size={40}
        className="text-red-400"
      />

      <h2 className="text-xl font-semibold">
        Unable to load notes
      </h2>

      <p className="text-muted">
        {error}
      </p>

      <button
        onClick={() => window.location.reload()}
        className="rounded-xl bg-primary px-6 py-3
        font-semibold text-black"
      >
        Try Again
      </button>

    </div>
  );
}

  return (
    <section className="space-y-8">

      {/* Page Header */}

      <div className="flex flex-wrap
      items-center justify-between gap-5">

        <div>

          <div className="flex items-center gap-2
          text-primary text-xs font-semibold
          tracking-widest">

            <Files size={18} />

            YOUR STUDY LIBRARY

          </div>

          <h1 className="mt-4 text-3xl
          md:text-4xl font-heading font-bold">

            My Notes

          </h1>

          <p className="mt-3 text-muted">

            Manage and organize your study materials.

          </p>

        </div>

        <Link
          to={`${basePath}/upload`}
          className="flex items-center gap-2
          rounded-xl bg-primary text-background
          px-5 py-3 font-semibold
          hover:bg-lime-300 transition-colors"
        >

          <Plus size={20} />

          Upload Notes

        </Link>

      </div>

      {/* Search and Filters */}

      <div className="flex flex-wrap
      items-center gap-3">

        <div className="relative flex-1 min-w-52">

          <Search
            size={20}
            className="absolute left-4 top-1/2
            -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="Search notes"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your notes..."
            className="w-full rounded-xl border
            border-border bg-surface
            pl-12 pr-4 py-3 outline-none
            focus:border-primary text-sm"
          />

        </div>

        <select
          aria-label="Filter by subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="rounded-xl border border-border
          bg-surface px-4 py-3 text-sm outline-none"
        >

          <option value="all">All Subjects</option>

          {subjects.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

        <select
          aria-label="Sort notes"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-xl border border-border
          bg-surface px-4 py-3 text-sm outline-none"
        >

          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A-Z</option>

        </select>

        {/* View Toggle */}

        <div className="flex gap-1 rounded-xl
        border border-border bg-surface p-1">

          {[
            { name: "grid", icon: LayoutGrid },
            { name: "list", icon: List },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                type="button"
                aria-label={`${item.name} view`}
                aria-pressed={view === item.name}
                onClick={() => setView(item.name)}
                className={`p-2.5 rounded-lg
                ${
                  view === item.name
                    ? "bg-primary text-background"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <Icon size={20} />
              </button>
            );
          })}

        </div>

      </div>

      {/* Results Count */}

      <p className="text-sm text-muted">

        Showing {filteredNotes.length} of {notes.length}
        {" "}documents 

      </p>

      {/* Notes Grid / List */}

      {filteredNotes.length > 0 ? (

        <div className={
          view === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5"
            : "flex flex-col gap-4"
        }>

          <AnimatePresence>

            {filteredNotes.map((note) => (

              <NoteCard
                key={note.id}
                note={note}
                view={view}
                onDelete={handleDelete}
                onView={setSelectedNote}
                isDeleting={deletingNote === note.id}
              />

            ))}

          </AnimatePresence>

        </div>

      ) : (

        <div className="rounded-2xl border
        border-dashed border-border bg-surface/50
        p-12 text-center">

          <Files
            size={48}
            className="mx-auto text-muted"
          />

          <h2 className="mt-5 text-xl
          font-heading font-semibold">

            No notes found

          </h2>

          <p className="mt-3 text-sm text-muted">

            Try changing your search or filters.

          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSubject("all");
            }}
            className="mt-5 text-primary text-sm"
          >

            Clear Filters

          </button>

        </div>

      )}

      {/* Document Details Panel */}

      {selectedNote && (

        <section
          ref={detailsRef}
          className="scroll-mt-28 rounded-2xl border border-primary/30 bg-surface p-6 space-y-5"
        >

          <div className="flex items-center
          justify-between gap-4">

            <h2 className="text-xl
            font-heading font-bold">

              Document Details

            </h2>

            <button
              type="button"
              aria-label="Close document details"
              onClick={() => setSelectedNote(null)}
              className="text-muted hover:text-primary"
            >

              <X size={23} />

            </button>


            <button
              type="button"
              onClick={() => handleProcessNote(selectedNote)}
              disabled={processingNote !== null || selectedNote.status !== "pending" || generatingQuiz !== null}
              className="flex w-full items-center justify-center
              gap-2 rounded-xl border border-primary
              px-5 py-3 font-semibold text-primary
              transition hover:bg-primary/10
              disabled:cursor-not-allowed disabled:opacity-50"
            >
              {processingNote === selectedNote.id ? (
              <>
                <LoaderCircle
                  size={20}
                  className="animate-spin"
                />
                Processing PDF...
              </>
            ) : (
              selectedNote.status === "processed" ? "PDF Processed" : "Process PDF"
              )}
            </button>




          </div>

          <h3 className="text-2xl font-heading">

            {selectedNote.title}

          </h3>

          <div className="grid grid-cols-2
          md:grid-cols-3 gap-4">

            {[
              ["Subject", selectedNote.subject],
              ["Pages", selectedNote.pages],
              ["File Size", selectedNote.size],
              ["Questions", selectedNote.questions],
              ["Upload Date", selectedNote.date],
              ["Status", selectedNote.status],
            ].map(([label, value]) => (

              <div
                key={label}
                className="rounded-xl border
                border-border bg-background p-4"
              >

                <p className="text-xs text-muted">
                  {label}
                </p>

                <p className="mt-2 text-sm font-semibold">
                  {value}
                </p>

              </div>

            ))}

          </div>

          <div className="rounded-xl border border-border bg-background p-5 space-y-4">
            <h3 className="flex items-center gap-2 font-semibold">
              <Sparkles size={20} className="text-primary" /> Generate Quiz
            </h3>
            <p className="text-xs text-muted">
              Development mode: the backend currently uses a fixed mock question.
            </p>
            {selectedNote.status === "processed" ? (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-sm space-y-2">
                    <span>Question count</span>
                    <select value={questionCount} disabled={generatingQuiz !== null}
                      onChange={(e) => setQuestionCount(Number(e.target.value))}
                      className="block w-full rounded-xl border border-border bg-surface p-3">
                      {[1, 5, 10, 15, 20].map((count) => (
                        <option key={count} value={count}>{count}</option>
                      ))}
                    </select>
                  </label>
                  <label className="text-sm space-y-2">
                    <span>Difficulty</span>
                    <select value={difficulty} disabled={generatingQuiz !== null}
                      onChange={(e) => setDifficulty(e.target.value)}
                      className="block w-full rounded-xl border border-border bg-surface p-3">
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </label>
                </div>
                <button type="button" onClick={() => handleGenerateQuiz(selectedNote)}
                  disabled={generatingQuiz !== null || processingNote !== null || deletingNote !== null}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-background disabled:opacity-50">
                  {generatingQuiz === selectedNote.id ? (
                    <><LoaderCircle size={20} className="animate-spin" /> Generating...</>
                  ) : "Generate Quiz"}
                </button>
              </>
            ) : <p className="text-sm text-muted">Process this PDF before generating a quiz.</p>}
            {quizFeedback?.noteId === selectedNote.id && (
              <p role="status" className={`text-sm ${quizFeedback.success ? "text-primary" : "text-red-400"}`}>
                {quizFeedback.message}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleViewPdf(selectedNote)}
            disabled={openingPdf}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-background transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {openingPdf ? "Opening PDF..." : "View PDF"}
          </button>

        </section>

      )}

    </section>
  );
}

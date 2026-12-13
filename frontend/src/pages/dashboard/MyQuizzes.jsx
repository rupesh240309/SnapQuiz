
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  BrainCircuit,
  Search,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { getQuizzes } from "../../services/quizService";
import AttemptHistory from "../../components/dashboard/AttemptHistory";
export default function MyQuizzes() {

  const [quizzes, setQuizzes] = useState([]);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { pathname } = useLocation();

  const isPreview = pathname.startsWith(
    "/dashboard-preview"
  );

  const loadQuizzes = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await getQuizzes();

      setQuizzes(response.quizzes || []);

    } catch (err) {

      console.error("Quiz loading failed:", err);

      const detail = err.response?.data?.detail;

      setError(
        typeof detail === "string"
          ? detail
          : "Unable to load quizzes"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    if (isPreview) {
      setQuizzes([]);
      setError("");
      setLoading(false);
      return;
    }

    loadQuizzes();

  }, [isPreview]);


  const filteredQuizzes = quizzes.filter((quiz) => {

    const query = search.trim().toLowerCase();

    const matchesSearch =
      (quiz.title || "")
        .toLowerCase()
        .includes(query);

    const matchesDifficulty =
      difficulty === "all" ||
      quiz.difficulty?.toLowerCase() ===
        difficulty.toLowerCase();

    return matchesSearch && matchesDifficulty;

  });


  return (

    <section className="space-y-8">

      {/* Page heading */}

      <div>

        <div className="flex items-center gap-2
        text-primary text-xs font-semibold
        tracking-widest">

          <BrainCircuit size={18} />

          YOUR QUIZ WORKSPACE

        </div>

        <h1 className="mt-4 text-3xl md:text-4xl
        font-heading font-bold">

          My Quizzes

        </h1>

        <p className="mt-3 text-muted">

          Test your knowledge and improve
          your understanding.

        </p>

      </div>


      {/* Quiz statistics */}

      <div className="rounded-2xl border
      border-border bg-surface p-6">

        <div className="flex items-center
        justify-between">

          <p className="text-sm text-muted">

            Available Practice Quizzes

          </p>

          {!isPreview && (

            <button
              type="button"
              onClick={loadQuizzes}
              disabled={loading}
              aria-label="Refresh quizzes"
              className="text-primary
              disabled:opacity-50"
            >

              <RefreshCw
                size={20}
                className={
                  loading ? "animate-spin" : ""
                }
              />

            </button>

          )}

        </div>

        <h2 className="mt-2 text-4xl
        font-heading font-bold text-primary">

          {loading ? "..." : quizzes.length}

        </h2>

        <p className="mt-3 text-xs text-muted">

          Quizzes saved in your workspace

        </p>

      </div>


      {/* Search and filter */}

      <div className="flex flex-wrap gap-4">

        <div className="relative flex-1 min-w-52">

          <Search
            size={20}
            className="absolute left-4 top-1/2
            -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            aria-label="Search quizzes"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search quizzes..."
            className="w-full rounded-xl border
            border-border bg-surface py-3
            pl-12 pr-4 outline-none
            focus:border-primary"
          />

        </div>

        <select
          aria-label="Filter by difficulty"
          value={difficulty}
          onChange={(e) =>
            setDifficulty(e.target.value)
          }
          className="rounded-xl border border-border
          bg-surface px-4 py-3 outline-none"
        >

          <option value="all">All Levels</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>

        </select>

      </div>


      {/* Preview state */}

      {isPreview ? (

        <div className="rounded-2xl border
        border-border bg-surface p-8 text-center">

          <BrainCircuit
            size={40}
            className="mx-auto text-primary"
          />

          <p className="mt-4 text-muted">

            Sign in to view your saved quizzes.

          </p>

        </div>

      ) : loading ? (

        /* Loading state */

        <div className="flex items-center
        justify-center gap-3 py-16 text-muted">

          <LoaderCircle
            size={28}
            className="animate-spin text-primary"
          />

          Loading quizzes...

        </div>

      ) : error ? (

        /* Error state */

        <div className="rounded-2xl border
        border-red-500/30 bg-red-500/10 p-6">

          <div className="flex items-center
          gap-3 text-red-400">

            <AlertCircle size={22} />

            {error}

          </div>

          <button
            type="button"
            onClick={loadQuizzes}
            className="mt-4 text-primary"
          >

            Try Again

          </button>

        </div>

      ) : (

        <>

          <p className="text-sm text-muted">

            {filteredQuizzes.length} quizzes available

          </p>

          {filteredQuizzes.length > 0 ? (

            <div className="grid grid-cols-1
            md:grid-cols-2 2xl:grid-cols-3 gap-5">

              {filteredQuizzes.map((quiz) => (

                <div
                  key={quiz.id}
                  className="rounded-2xl border
                  border-border bg-surface p-6
                  space-y-5 hover:border-primary/50
                  transition-colors"
                >

                  <div className="flex items-center
                  justify-between gap-3">

                    <div className="rounded-xl
                    bg-primary/10 p-3 text-primary">

                      <BrainCircuit size={25} />

                    </div>

                    <span className={`rounded-full
                    px-3 py-1 text-xs font-medium
                    ${
                      quiz.difficulty === "Easy"
                        ? "bg-green-500/10 text-green-400"
                        : quiz.difficulty === "Hard"
                        ? "bg-red-500/10 text-red-400"
                        : "bg-yellow-500/10 text-yellow-400"
                    }`}>

                      {quiz.difficulty}

                    </span>

                  </div>

                  <h2 className="text-xl
                  font-heading font-bold break-words">

                    {quiz.title}

                  </h2>

                  <div className="space-y-3
                  text-sm text-muted">

                    <div className="flex
                    justify-between">

                      <span>Language</span>

                      <span>
                        {quiz.language || "English"}
                      </span>

                    </div>

                    <div className="flex
                    justify-between">

                      <span>Created</span>

                      <span>
                        {quiz.created_at
                          ? new Date(
                              quiz.created_at
                            ).toLocaleDateString("en-IN")
                          : "Unknown"}
                      </span>

                    </div>

                    <div className="flex
                    justify-between">

                      <span>Status</span>

                      <span className="text-primary">

                        Saved

                      </span>

                    </div>

                  </div>

                  <Link
                    to={`/dashboard/quizzes/${quiz.id}`}
                    className="block w-full rounded-xl
                    bg-primary py-3 font-semibold
                    text-black text-center
                    hover:brightness-110 transition-all"
                  >
                    Start Quiz
                  </Link>

                </div>

              ))}

            </div>

          ) : (

            <div className="rounded-2xl border
            border-dashed border-border
            p-12 text-center">

              <BrainCircuit
                size={48}
                className="mx-auto text-muted"
              />

              <h2 className="mt-4 text-xl
              font-heading">

                No quizzes found

              </h2>

              <p className="mt-2 text-sm text-muted">

                Generate a quiz from your uploaded notes.

              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setDifficulty("all");
                }}
                className="mt-4 text-primary"
              >

                Clear Filters

              </button>

            </div>

          )}

        </>

      )}

      {!isPreview && (
        <div className="mt-10">
         <AttemptHistory />
        </div>
     )}

    </section>

  );

}


import { useState } from "react";
import { useLocation } from "react-router-dom";

import {
  BrainCircuit,
  Search,
} from "lucide-react";

import QuizCard from "../../components/dashboard/QuizCard";
import { quizData } from "../../data/quizData";

export default function MyQuizzes() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");

  const { pathname } = useLocation();

  const basePath = pathname.startsWith(
    "/dashboard-preview"
  )
    ? "/dashboard-preview"
    : "/dashboard";

  const filteredQuizzes = quizData.filter((quiz) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      quiz.title.toLowerCase().includes(query) ||
      quiz.subject.toLowerCase().includes(query);

    const matchesDifficulty =
      difficulty === "all" ||
      quiz.difficulty === difficulty;

    return matchesSearch && matchesDifficulty;
  });

  return (
    <section className="space-y-8">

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

      <div className="rounded-2xl border
      border-border bg-surface p-6">

        <p className="text-sm text-muted">
          Available Practice Quizzes
        </p>

        <h2 className="mt-2 text-4xl
        font-heading font-bold text-primary">

          {quizData.length}

        </h2>

        <p className="mt-3 text-xs text-muted">
          Demo questions · AI generation pending
        </p>

      </div>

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
            onChange={(e) => setSearch(e.target.value)}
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
          onChange={(e) => setDifficulty(e.target.value)}
          className="rounded-xl border border-border
          bg-surface px-4 py-3 outline-none"
        >

          <option value="all">All Levels</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>

        </select>

      </div>

      <p className="text-sm text-muted">

        {filteredQuizzes.length} quizzes available

      </p>

      {filteredQuizzes.length > 0 ? (

        <div className="grid grid-cols-1
        md:grid-cols-2 2xl:grid-cols-3 gap-5">

          {filteredQuizzes.map((quiz) => (

            <QuizCard
              key={quiz.id}
              quiz={quiz}
              basePath={basePath}
            />

          ))}

        </div>

      ) : (

        <div className="rounded-2xl border
        border-dashed border-border p-12 text-center">

          <BrainCircuit
            size={48}
            className="mx-auto text-muted"
          />

          <h2 className="mt-4 text-xl font-heading">
            No quizzes found
          </h2>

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

    </section>
  );
}

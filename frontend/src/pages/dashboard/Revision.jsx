
import {
  useEffect,
  useState,
} from "react";

import {
  CalendarClock,
  CheckCircle2,
  BrainCircuit,
  BookOpen,
} from "lucide-react";

import Flashcard from "../../components/dashboard/Flashcard";

import { revisionData } from "../../data/revisionData";

import {
  calculateNextReview,
  getDueCards,
  formatReviewDate,
} from "../../utils/spacedRepetition";

const STORAGE_KEY = "snapquiz-demo-revision-v1";

function loadCards() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (
        Array.isArray(parsed) &&
        parsed.length > 0 &&
        parsed.every((card) =>
          card &&
          typeof card.question === "string" &&
          typeof card.answer === "string" &&
          Number.isFinite(Date.parse(card.nextReview))
        )
      ) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn("Unable to load revision data", error);
  }

  return revisionData;
}

export default function Revision() {
  const [cards, setCards] = useState(loadCards);

  const [reviewed, setReviewed] = useState(0);

  const [now, setNow] = useState(Date.now);

  const [storageError, setStorageError] = useState(false);

  // Save demo revision progress.

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cards)
      );

      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [cards]);

  // Refresh the due queue every 30 seconds.

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  const dueCards = getDueCards(cards, now);

  const currentCard = dueCards[0];

  const upcomingCards = cards.length - dueCards.length;

  function handleRate(rating) {
    if (!currentCard) return;

    const nextReview = calculateNextReview(rating);

    setCards((previous) =>
      previous.map((card) =>
        card.id === currentCard.id
          ? {
              ...card,
              nextReview,
              lastRating: rating,
              reviewCount: card.reviewCount + 1,
            }
          : card
      )
    );

    setReviewed((previous) => previous + 1);

    setNow(Date.now());
  }

  const statistics = [
    {
      title: "Due Now",
      value: dueCards.length,
      icon: CalendarClock,
    },
    {
      title: "Reviewed This Session",
      value: reviewed,
      icon: CheckCircle2,
    },
    {
      title: "Upcoming",
      value: upcomingCards,
      icon: BrainCircuit,
    },
  ];

  const schedule = [...cards].sort(
    (a, b) =>
      new Date(a.nextReview) -
      new Date(b.nextReview)
  );

  return (
    <section className="space-y-8">

      {/* Page Header */}

      <div>

        <div className="flex items-center
        gap-2 text-primary text-xs
        font-semibold tracking-widest">

          <CalendarClock size={18} />

          SMART LEARNING SYSTEM

        </div>

        <h1 className="mt-4 text-3xl md:text-4xl
        font-heading font-bold">

          Daily Revision

        </h1>

        <p className="mt-3 text-muted">

          Review what you've learned and
          strengthen your memory.

        </p>

        <p className="mt-2 text-xs text-muted">
          Demo flashcards · Local browser storage
        </p>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1
      sm:grid-cols-3 gap-5">

        {statistics.map((item) => {
          const Icon = item.icon;

          return (

            <article
              key={item.title}
              className="rounded-2xl border
              border-border bg-surface p-6"
            >

              <Icon
                size={26}
                className="text-primary"
              />

              <p className="mt-4 text-sm text-muted">
                {item.title}
              </p>

              <h2 className="mt-2 text-3xl
              font-heading font-bold">

                {item.value}

              </h2>

            </article>

          );
        })}

      </div>

      {/* Revision Queue */}

      {currentCard ? (

        <Flashcard
          key={currentCard.id}
          card={currentCard}
          onRate={handleRate}
        />

      ) : (

        <div className="rounded-3xl border
        border-primary/20 bg-surface
        p-12 text-center">

          <CheckCircle2
            size={60}
            className="mx-auto text-primary"
          />

          <h2 className="mt-6 text-2xl
          font-heading font-bold">

            You're all caught up!

          </h2>

          <p className="mt-3 text-muted">

            No flashcards are due right now.
            Come back when your next review is scheduled.

          </p>

        </div>

      )}

      {/* Review Schedule */}

      <div className="space-y-4">

        <h2 className="text-xl
        font-heading font-bold">

          Review Schedule

        </h2>

        {schedule.map((card) => {

          const due =
            new Date(card.nextReview).getTime() <= now;

          return (

            <article
              key={card.id}
              className="flex flex-wrap
              items-center gap-4 rounded-2xl
              border border-border bg-surface p-5"
            >

              <div className="w-12 h-12
              rounded-xl bg-primary/10
              text-primary flex items-center
              justify-center">

                <BookOpen size={24} />

              </div>

              <div className="flex-1 min-w-40">

                <h3 className="font-semibold">
                  {card.topic}
                </h3>

                <p className="mt-1 text-xs text-muted">
                  {card.subject}
                </p>

                <p className="mt-2 text-xs text-muted">
                  Reviewed {card.reviewCount} times
                </p>

              </div>

              <div className="text-right">

                <p className={`text-sm font-medium
                ${due ? "text-primary" : "text-muted"}`}>

                  {due
                    ? "Due Now"
                    : formatReviewDate(card.nextReview)}

                </p>

                {card.lastRating && (

                  <p className="mt-2 text-xs
                  text-muted capitalize">

                    Last rating: {card.lastRating}

                  </p>

                )}

              </div>

            </article>

          );
        })}

      </div>

      {storageError && (
        <p role="alert" className="text-sm text-amber-400">
          Browser storage is unavailable.
          Revision progress may be lost on refresh.
        </p>
      )}

      <p className="text-xs text-muted text-center">

        Revision schedules are saved on this browser.
        Cloud synchronization is not connected yet.

      </p>

    </section>
  );
}

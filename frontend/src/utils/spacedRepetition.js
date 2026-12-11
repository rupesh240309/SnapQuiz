
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

export const reviewIntervals = {
  again: 10 * MINUTE,
  hard: 1 * DAY,
  good: 3 * DAY,
  easy: 7 * DAY,
};

export function calculateNextReview(
  rating,
  now = Date.now()
) {
  const interval = reviewIntervals[rating];

  if (interval === undefined) {
    throw new Error("Invalid review rating");
  }

  return new Date(now + interval).toISOString();
}

export function isDue(card, now = Date.now()) {
  return new Date(card.nextReview).getTime() <= now;
}

export function getDueCards(cards, now = Date.now()) {
  return cards
    .filter((card) => isDue(card, now))
    .sort(
      (a, b) =>
        new Date(a.nextReview) -
        new Date(b.nextReview)
    );
}

export function formatReviewDate(date) {
  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

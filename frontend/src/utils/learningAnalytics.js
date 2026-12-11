
export function calculateAccuracy(correct, attempted) {
  if (attempted <= 0) return null;

  return Math.round((correct / attempted) * 100);
}

export function getTopicStatus(accuracy, attempted) {
  if (attempted < 5 || accuracy === null) {
    return "Insufficient Data";
  }

  if (accuracy >= 80) return "Strong";

  if (accuracy >= 70) return "Improving";

  return "Needs Practice";
}

export function analyzeTopics(topics) {
  return topics.map((topic) => {
    const accuracy = calculateAccuracy(
      topic.correct,
      topic.attempted
    );

    return {
      ...topic,
      accuracy,
      incorrect: topic.attempted - topic.correct,
      status: getTopicStatus(
        accuracy,
        topic.attempted
      ),
    };
  });
}

export function getWeakTopics(topics) {
  return analyzeTopics(topics)
    .filter(
      (topic) => topic.status === "Needs Practice"
    )
    .sort((a, b) => a.accuracy - b.accuracy);
}

export function getOverallStats(topics) {
  const analyzed = analyzeTopics(topics);

  const attempted = topics.reduce(
    (sum, topic) => sum + topic.attempted,
    0
  );

  const correct = topics.reduce(
    (sum, topic) => sum + topic.correct,
    0
  );

  return {
    attempted,
    correct,
    incorrect: attempted - correct,

    accuracy: calculateAccuracy(correct, attempted),

    strongTopics: analyzed.filter(
      (topic) => topic.status === "Strong"
    ).length,

    weakTopics: analyzed.filter(
      (topic) => topic.status === "Needs Practice"
    ).length,
  };
}

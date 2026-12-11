
const today = new Date().toISOString();

const tomorrow = new Date(
  Date.now() + 24 * 60 * 60 * 1000
).toISOString();

export const revisionData = [
  {
    id: 1,
    topic: "Object-Oriented Programming",
    subject: "Computer Science",
    question: "What is encapsulation in OOP?",
    answer:
      "Encapsulation combines data and methods inside a class and controls access to its internal state.",
    nextReview: today,
    reviewCount: 0,
    lastRating: null,
  },
  {
    id: 2,
    topic: "Matrix Operations",
    subject: "Mathematics",
    question: "What is an identity matrix?",
    answer:
      "A square matrix with ones on its main diagonal and zeros elsewhere.",
    nextReview: today,
    reviewCount: 0,
    lastRating: null,
  },
  {
    id: 3,
    topic: "Engineering Mechanics",
    subject: "Mechanical Engineering",
    question: "What is the moment of a force?",
    answer:
      "The turning effect of a force about a point, calculated using force multiplied by perpendicular distance.",
    nextReview: today,
    reviewCount: 0,
    lastRating: null,
  },
  {
    id: 4,
    topic: "C++ Fundamentals",
    subject: "Computer Science",
    question: "What is the difference between while and do-while loops?",
    answer:
      "A while loop checks the condition before execution. A do-while loop checks it after execution.",
    nextReview: today,
    reviewCount: 0,
    lastRating: null,
  },
  {
    id: 5,
    topic: "Differential Calculus",
    subject: "Mathematics",
    question: "What is the derivative of x raised to power n?",
    answer:
      "Using the power rule, the derivative is n multiplied by x raised to power n minus one.",
    nextReview: today,
    reviewCount: 0,
    lastRating: null,
  },
  {
    id: 6,
    topic: "Newton's Laws",
    subject: "Physics",
    question: "State Newton's second law for constant mass.",
    answer:
      "The net force acting on an object equals its mass multiplied by its acceleration: F = ma.",
    nextReview: tomorrow,
    reviewCount: 0,
    lastRating: null,
  },
  {
    id: 7,
    topic: "Operating Systems",
    subject: "Computer Science",
    question: "What is a process?",
    answer:
      "A process is an instance of a program in execution, together with its execution state and allocated resources.",
    nextReview: tomorrow,
    reviewCount: 0,
    lastRating: null,
  },
];


export const quizData = [
  {
    id: "cpp-fundamentals",
    title: "C++ Fundamentals",
    subject: "Computer Science",
    difficulty: "Easy",
    questions: [
      {
        id: 1,
        question: "Which keyword declares an integer in C++?",
        options: ["float", "int", "char", "double"],
        correctAnswer: 1,
        explanation:
          "The int keyword declares an integer variable.",
        source: null,
      },
      {
        id: 2,
        question: "Which object displays output in C++?",
        options: ["cin", "cout", "input", "scan"],
        correctAnswer: 1,
        explanation:
          "std::cout writes output to the standard output stream.",
        source: null,
      },
      {
        id: 3,
        question: "Which loop executes its body at least once?",
        options: ["for", "while", "do-while", "None"],
        correctAnswer: 2,
        explanation:
          "A do-while loop checks its condition after executing the body.",
        source: null,
      },
    ],
  },
  {
    id: "engineering-mathematics",
    title: "Engineering Mathematics",
    subject: "Mathematics",
    difficulty: "Medium",
    questions: [
      {
        id: 1,
        question: "What is the derivative of x²?",
        options: ["x", "2x", "x³", "2"],
        correctAnswer: 1,
        explanation:
          "Using the power rule, d(x²)/dx = 2x.",
        source: null,
      },
      {
        id: 2,
        question: "What is the determinant of a 2×2 identity matrix?",
        options: ["0", "2", "1", "-1"],
        correctAnswer: 2,
        explanation:
          "The determinant of an identity matrix is 1.",
        source: null,
      },
      {
        id: 3,
        question: "What is the integral of cos(x)?",
        options: ["-sin(x) + C", "sin(x) + C", "cos(x) + C", "x + C"],
        correctAnswer: 1,
        explanation:
          "The derivative of sin(x) is cos(x).",
        source: null,
      },
    ],
  },
  {
    id: "engineering-mechanics",
    title: "Engineering Mechanics",
    subject: "Mechanical Engineering",
    difficulty: "Hard",
    questions: [
      {
        id: 1,
        question: "A perpendicular force of 20 N acts 0.5 m from a pivot. What is its moment?",
        options: ["40 Nm", "20 Nm", "10 Nm", "5 Nm"],
        correctAnswer: 2,
        explanation:
          "Moment = Force × perpendicular distance = 20 × 0.5 = 10 Nm.",
        source: null,
      },
      {
        id: 2,
        question: "What is the SI unit of mass moment of inertia?",
        options: ["Nm", "kg m²", "N/m", "kg/m²"],
        correctAnswer: 1,
        explanation:
          "Mass moment of inertia measures mass distribution relative to an axis.",
        source: null,
      },
      {
        id: 3,
        question: "What is required for planar rigid-body static equilibrium?",
        options: [
          "Only zero horizontal force",
          "Only zero vertical force",
          "Only zero moment",
          "Zero net force and zero net moment",
        ],
        correctAnswer: 3,
        explanation:
          "Static equilibrium requires zero resultant force and zero resultant moment.",
        source: null,
      },
    ],
  },
];


import api from "./api";


// Generate quiz

export const generateQuiz = async ({
  noteId,
  title,
  questionCount = 10,
  difficulty = "medium",
}) => {
  const response = await api.post(
    "/api/quizzes/generate",
    {
      note_id: noteId,
      title: title,
      question_count: questionCount,
      difficulty: difficulty,
    },
    {
      timeout: 300000,
    }
  );

  return response.data;
};


// Retrieve all saved quizzes

export const getQuizzes = async () => {
  const response = await api.get("/api/quizzes");

  return response.data;
};


// Retrieve selected quiz details

export const getQuizDetails = async (quizId) => {

  if (!quizId) {
    throw new Error("Quiz ID is required");
  }

  const response = await api.get(
    `/api/quizzes/${encodeURIComponent(quizId)}`
  );

  return response.data;
};


export const submitQuiz = async (quizId, answers) => {

  if (!quizId) {
    throw new Error("Quiz ID is required");
  }

  const formattedAnswers = Object.entries(answers).map(
    ([questionId, selectedOption]) => ({
      question_id: questionId,
      selected_option: selectedOption,
    })
  );

  const response = await api.post(
    `/api/quizzes/${encodeURIComponent(quizId)}/submit`,
    {
      answers: formattedAnswers,
    }
  );

  return response.data;
};

// Retrieve quiz attempt history

export const getAttemptHistory = async (limit = 50) => {
  const response = await api.get("/api/quizzes/attempts", {
    params: { limit },
  });

  return response.data;
};

// Retrieve user performance analytics

export const getAnalytics = async () => {
  const response = await api.get("/api/quizzes/analytics");

  return response.data;
};
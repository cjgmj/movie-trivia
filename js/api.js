import { decodeHtmlEntities } from "./utils.js";

const TRIVIA_URL = "https://opentdb.com/api.php?amount=50&category=11";
const MOVIES_URL = "./data/movies.json";

async function readJson(url, fetchImpl) {
  const response = await fetchImpl(url);
  if (!response.ok)
    throw new Error(`Request failed with status ${response.status}`);
  return response.json();
}

export function decodeTriviaQuestions(questions) {
  return questions.map((question) => ({
    ...question,
    question: decodeHtmlEntities(question.question),
    correct_answer: decodeHtmlEntities(question.correct_answer),
    incorrect_answers: (question.incorrect_answers || []).map(
      decodeHtmlEntities,
    ),
  }));
}

export async function fetchTriviaQuestions({
  fetchImpl = globalThis.fetch,
  fallback = [],
} = {}) {
  const fallbackQuestions = Array.isArray(fallback)
    ? decodeTriviaQuestions(fallback)
    : [];
  if (typeof fetchImpl !== "function") return fallbackQuestions;
  try {
    const payload = await readJson(TRIVIA_URL, fetchImpl);
    return payload.response_code === 0 && Array.isArray(payload.results)
      ? decodeTriviaQuestions(payload.results)
      : fallbackQuestions;
  } catch {
    return fallbackQuestions;
  }
}

export async function fetchMovieData({
  fetchImpl = globalThis.fetch,
  fallback = [],
} = {}) {
  if (typeof fetchImpl !== "function") return fallback;
  try {
    const movies = await readJson(MOVIES_URL, fetchImpl);
    return Array.isArray(movies) ? movies : fallback;
  } catch {
    return fallback;
  }
}

export async function loadQuestionSources({
  fetchImpl = globalThis.fetch,
  movieFallback = [],
} = {}) {
  const movies = await fetchMovieData({ fetchImpl, fallback: movieFallback });
  const triviaQuestions = await fetchTriviaQuestions({
    fetchImpl,
    fallback: [],
  });
  return { triviaQuestions, movies };
}

export { MOVIES_URL, TRIVIA_URL };

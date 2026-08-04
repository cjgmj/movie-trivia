import { decodeHtmlEntities, shuffle, unique } from "./utils.js";

const QUESTION_TYPES = ["multiple", "true-false", "emoji"];
const DIFFICULTIES = new Set(["easy", "medium", "hard"]);

// Keep offline play independent from the data fetch while avoiding a second full catalog.
const MOVIE_FALLBACK = [
  ["The Godfather", "🤵 🍝 🔫"],
  ["The Shawshank Redemption", "🔒 🪨 🕊️"],
  ["The Dark Knight", "🦇 🃏 🌃"],
  ["Pulp Fiction", "💼 🍔 🔫"],
  ["Forrest Gump", "🏃 🍫 🪶"],
  ["Inception", "💭 🌀 🛏️"],
  ["The Matrix", "💊 🕶️ 💻"],
  ["Goodfellas", "🍷 🤵 💰"],
  ["Interstellar", "🚀 🌌 ⏳"],
  ["The Lord of the Rings: The Fellowship of the Ring", "💍 🧙‍♂️ 🌋"],
  ["The Lord of the Rings: The Two Towers", "💍 🏰 ⚔️"],
  ["The Lord of the Rings: The Return of the King", "💍 👑 🦅"],
  ["Star Wars: A New Hope", "⭐ 🚀 ⚔️"],
  ["The Empire Strikes Back", "❄️ 🤖 ⚔️"],
  ["Return of the Jedi", "🌲 🪐 🐻"],
  ["The Lion King", "🦁 👑 🌅"],
  ["Toy Story", "🤠 🚀 🧸"],
  ["Finding Nemo", "🐠 🔍 🌊"],
  ["Up", "🎈 🏠 ☁️"],
  ["WALL-E", "🤖 🌱 🚀"],
].map(([title, emojis]) => ({ title, emojis }));

function makeQuestion(
  type,
  question,
  options,
  correctAnswer,
  difficulty,
  random,
) {
  const cleanOptions = unique(options.map(decodeHtmlEntities));
  const cleanCorrectAnswer = decodeHtmlEntities(correctAnswer);
  if (!cleanOptions.includes(cleanCorrectAnswer) || cleanOptions.length < 2)
    return null;
  return {
    type,
    question: decodeHtmlEntities(question),
    options:
      type === "true-false" ? cleanOptions : shuffle(cleanOptions, random),
    correctAnswer: cleanCorrectAnswer,
    difficulty,
  };
}

function fromTrivia(item, requestedType, difficulty, random) {
  const type =
    requestedType || (item.type === "boolean" ? "true-false" : "multiple");
  const correctAnswer = decodeHtmlEntities(item.correct_answer);
  const options =
    type === "true-false"
      ? ["True", "False"]
      : [correctAnswer, ...(item.incorrect_answers || [])];
  return makeQuestion(
    type,
    item.question,
    options,
    correctAnswer,
    difficulty,
    random,
  );
}

function questionKey(question) {
  return `${question.type}|${question.question}`;
}

function fromMovie(movie, movies, difficulty, random) {
  const distractors = shuffle(
    movies.filter((candidate) => candidate.title !== movie.title),
    random,
  )
    .slice(0, 3)
    .map((candidate) => candidate.title);
  return makeQuestion(
    "emoji",
    `Which movie is represented by these emojis? ${movie.emojis}`,
    [movie.title, ...distractors],
    movie.title,
    difficulty,
    random,
  );
}

export function createQuestions({
  triviaQuestions = [],
  movies = [],
  count = 5,
  difficulty = "easy",
  random = Math.random,
} = {}) {
  const safeDifficulty = DIFFICULTIES.has(difficulty) ? difficulty : "easy";
  const requestedCount = [5, 10, 20].includes(Number(count))
    ? Number(count)
    : 5;
  const trivia = triviaQuestions.filter(
    (item) => item && item.question && item.correct_answer,
  );
  const multipleTrivia = trivia.filter((item) => item.type !== "boolean");
  const booleanTrivia = trivia.filter(
    (item) =>
      item.type === "boolean" &&
      ["True", "False"].includes(decodeHtmlEntities(item.correct_answer)),
  );
  const localMovies = [];
  const seenMovies = new Set();
  for (const movie of shuffle(
    movies.filter((item) => item && item.title && item.emojis),
    random,
  )) {
    const identity = `${movie.title}|${movie.emojis}`;
    if (!seenMovies.has(identity)) {
      seenMovies.add(identity);
      localMovies.push(movie);
    }
  }

  const pools = {
    multiple: multipleTrivia.map((item) =>
      fromTrivia(item, "multiple", safeDifficulty, random),
    ),
    "true-false": booleanTrivia.map((item) =>
      fromTrivia(item, "true-false", safeDifficulty, random),
    ),
    emoji: localMovies.map((movie) =>
      fromMovie(movie, localMovies, safeDifficulty, random),
    ),
  };
  const usedKeys = new Set();
  for (const type of QUESTION_TYPES) {
    pools[type] = pools[type].filter((question) => {
      if (!question) return false;
      const key = questionKey(question);
      if (usedKeys.has(key)) return false;
      usedKeys.add(key);
      return true;
    });
  }

  const selected = [];
  while (selected.length < requestedCount) {
    let added = false;
    for (const type of QUESTION_TYPES) {
      const question = pools[type].shift();
      if (question) {
        selected.push(question);
        added = true;
        if (selected.length === requestedCount) break;
      }
    }
    if (!added) break;
  }

  return shuffle(selected, random);
}

export { DIFFICULTIES, MOVIE_FALLBACK, QUESTION_TYPES };

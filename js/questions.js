import { decodeHtmlEntities, shuffle, unique } from './utils.js';

const QUESTION_TYPES = ['multiple', 'true-false', 'emoji'];
const DIFFICULTIES = new Set(['easy', 'medium', 'hard']);

function makeQuestion(type, question, options, correctAnswer, difficulty, random) {
  const cleanOptions = unique(options.map(decodeHtmlEntities));
  if (!cleanOptions.includes(correctAnswer) || cleanOptions.length < 2) return null;
  return {
    type,
    question: decodeHtmlEntities(question),
    options: shuffle(cleanOptions, random),
    correctAnswer: decodeHtmlEntities(correctAnswer),
    difficulty
  };
}

function fromTrivia(item, requestedType, difficulty, random) {
  const type = requestedType || (item.type === 'boolean' ? 'true-false' : 'multiple');
  const correctAnswer = decodeHtmlEntities(item.correct_answer);
  const options = type === 'true-false'
    ? ['True', 'False']
    : [correctAnswer, ...(item.incorrect_answers || [])];
  return makeQuestion(type, item.question, options, correctAnswer, difficulty, random);
}

function fromMovie(movie, movies, difficulty, random) {
  const distractors = shuffle(movies.filter((candidate) => candidate.title !== movie.title), random)
    .slice(0, 3)
    .map((candidate) => candidate.title);
  return makeQuestion(
    'emoji',
    `Which movie is represented by these emojis? ${movie.emojis}`,
    [movie.title, ...distractors],
    movie.title,
    difficulty,
    random
  );
}

export function createQuestions({ triviaQuestions = [], movies = [], count = 5, difficulty = 'easy', random = Math.random } = {}) {
  const safeDifficulty = DIFFICULTIES.has(difficulty) ? difficulty : 'easy';
  const requestedCount = [5, 10, 20].includes(Number(count)) ? Number(count) : 5;
  const sources = [];
  const trivia = triviaQuestions.filter((item) => item && item.question && item.correct_answer);
  const multipleTrivia = trivia.filter((item) => item.type !== 'boolean');
  const booleanTrivia = trivia.filter((item) => item.type === 'boolean' && ['True', 'False'].includes(item.correct_answer));
  const localMovies = movies.filter((movie) => movie && movie.title && movie.emojis);
  const targetTypes = QUESTION_TYPES;

  for (let index = 0; index < requestedCount; index += 1) {
    const type = targetTypes[index % targetTypes.length];
    let question = null;
    if (type === 'multiple' && multipleTrivia.length) {
      const item = multipleTrivia[index % multipleTrivia.length];
      question = fromTrivia(item, 'multiple', safeDifficulty, random);
    } else if (type === 'true-false' && booleanTrivia.length) {
      const item = booleanTrivia[index % booleanTrivia.length];
      question = fromTrivia(item, 'true-false', safeDifficulty, random);
    } else if (localMovies.length) {
      question = fromMovie(localMovies[index % localMovies.length], localMovies, safeDifficulty, random);
    }
    if (question) sources.push(question);
  }

  return shuffle(sources, random).slice(0, requestedCount);
}

export { DIFFICULTIES, QUESTION_TYPES };

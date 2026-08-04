import { loadQuestionSources } from "./api.js";
import { createQuestions, MOVIE_FALLBACK } from "./questions.js";
import { createGame } from "./game.js";
import { createUI } from "./ui.js";

const ui = createUI();
let game = null;
let questions = [];
let transitionTimer = null;
let settings = { difficulty: "easy", count: 5 };
let starting = false;

function applyTheme(theme) {
  const nextTheme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", nextTheme);
  try {
    window.localStorage.setItem("movietrivia-theme", nextTheme);
  } catch {
    // Theme still applies when browser storage is unavailable.
  }
  ui.nodes.themeToggle.setAttribute(
    "aria-pressed",
    String(nextTheme === "light"),
  );
  ui.nodes.themeToggle.setAttribute(
    "aria-label",
    nextTheme === "light" ? "Switch to dark theme" : "Switch to light theme",
  );
}

function clearTransition() {
  if (transitionTimer !== null) {
    window.clearTimeout(transitionTimer);
    transitionTimer = null;
  }
}

function readSettings() {
  const data = new FormData(ui.nodes.form);
  return {
    difficulty: String(data.get("difficulty") || "easy"),
    count: Number(data.get("count") || 5),
  };
}

function endGame() {
  clearTransition();
  if (game) game.destroy();
  ui.renderSummary(game.getState(), questions);
  ui.show("summary");
  ui.focusSummary();
}

function scheduleNext() {
  clearTransition();
  transitionTimer = window.setTimeout(() => {
    transitionTimer = null;
    if (game.nextQuestion())
      ui.renderQuestion(
        game.getCurrentQuestion(),
        game.getState().currentIndex,
        questions.length,
      );
    else endGame();
  }, 900);
}

function answer(option) {
  if (!game || game.getState().answered) return;
  const question = game.getCurrentQuestion();
  const correct = game.submitAnswer(option);
  ui.showFeedback(correct, false, question);
  scheduleNext();
}

async function startGame(event) {
  if (event) event.preventDefault();
  if (starting) return;
  starting = true;
  clearTransition();
  settings = readSettings();
  try {
    if (game) game.destroy();
    const sources = await loadQuestionSources({
      movieFallback: MOVIE_FALLBACK,
    });
    questions = createQuestions({ ...sources, ...settings });
    if (!questions.length) return;
    game = createGame({ questions, difficulty: settings.difficulty });
    game.onTick((seconds) => ui.renderTimer(seconds));
    game.onTimeUp((state, question) => {
      ui.showFeedback(false, true, question);
      scheduleNext();
    });
    game.start();
    ui.show("game");
    ui.renderQuestion(game.getCurrentQuestion(), 0, questions.length);
    ui.renderTimer(game.getState().timeLeft);
  } finally {
    starting = false;
  }
}

ui.nodes.form.addEventListener("submit", startGame);
ui.nodes.answers.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-answer]");
  if (button) answer(button.dataset.answer);
});
ui.nodes.replay.addEventListener("click", startGame);
ui.nodes.settings.addEventListener("click", () => {
  clearTransition();
  if (game) game.destroy();
  ui.show("start");
});
ui.nodes.themeToggle.addEventListener("click", () => {
  applyTheme(
    document.documentElement.dataset.theme === "light" ? "dark" : "light",
  );
});
let storedTheme = "dark";
try {
  storedTheme = window.localStorage.getItem("movietrivia-theme") || "dark";
} catch {
  // Use dark theme when browser storage is unavailable.
}
applyTheme(storedTheme);
ui.show("start");

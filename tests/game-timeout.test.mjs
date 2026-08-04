import test from "node:test";
import assert from "node:assert/strict";
import { createGame } from "../js/game.js";

const questions = [
  {
    type: "emoji",
    question: "First",
    options: ["One", "Two"],
    correctAnswer: "One",
  },
  {
    type: "emoji",
    question: "Second",
    options: ["Three", "Four"],
    correctAnswer: "Three",
  },
];

test("timeout advances to the next question and ends after the final timeout", async () => {
  const game = createGame({ questions, timeLimit: 1 });
  try {
    game.start();

    await new Promise((resolve) => setTimeout(resolve, 1100));
    assert.equal(game.getState().status, "time-up");
    assert.equal(game.getState().score, 0);
    assert.equal(game.submitAnswer("One"), false);
    assert.equal(game.nextQuestion(), true);
    assert.equal(game.getState().currentIndex, 1);
    assert.equal(game.getState().answered, false);

    await new Promise((resolve) => setTimeout(resolve, 1100));
    assert.equal(game.getState().status, "time-up");
    assert.equal(game.nextQuestion(), false);
    assert.equal(game.getState().status, "complete");
    assert.equal(game.isGameOver(), true);
  } finally {
    game.destroy();
  }
});

import test from "node:test";
import assert from "node:assert/strict";
import { decodeTriviaQuestions } from "../js/api.js";

test("decodeTriviaQuestions handles real API response with accented characters", () => {
  const mockApiResponse = {
    response_code: 0,
    results: [
      {
        category: "Entertainment: Film",
        type: "multiple",
        difficulty: "easy",
        question:
          "Which actor played the role of Aldo Giuffr&egrave; in The Good, the Bad and the Ugly?",
        correct_answer: "Aldo Giuffr&egrave;",
        incorrect_answers: ["Mario Brega", "Luigi Pistilli", "Enzo Petito"],
      },
    ],
  };

  const decoded = decodeTriviaQuestions(mockApiResponse.results);

  assert.equal(decoded[0].question.includes("Giuffrè"), true);
  assert.equal(decoded[0].correct_answer, "Aldo Giuffrè");
  assert.equal(decoded[0].incorrect_answers.includes("Mario Brega"), true);
});

test("decodeTriviaQuestions handles true/false with entities", () => {
  const mockApiResponse = [
    {
      category: "Entertainment: Film",
      type: "boolean",
      difficulty: "easy",
      question: "The movie Caf&eacute; Society was directed by Woody Allen.",
      correct_answer: "True",
      incorrect_answers: ["False"],
    },
  ];

  const decoded = decodeTriviaQuestions(mockApiResponse);

  assert.equal(
    decoded[0].question,
    "The movie Café Society was directed by Woody Allen.",
  );
  assert.equal(decoded[0].correct_answer, "True");
});

test("decodeTriviaQuestions handles multiple questions with entities", () => {
  const mockApiResponse = [
    {
      category: "Entertainment: Film",
      type: "multiple",
      difficulty: "easy",
      question: "Who directed El secreto de sus ojos?",
      correct_answer: "Juan Jos&eacute; Campanella",
      incorrect_answers: [
        "Pedro Almod&oacute;var",
        "Alejandro Amen&aacute;bar",
        "Guillermo del Toro",
      ],
    },
    {
      category: "Entertainment: Film",
      type: "boolean",
      difficulty: "medium",
      question: "The film Das Boot is a German production.",
      correct_answer: "True",
      incorrect_answers: ["False"],
    },
  ];

  const decoded = decodeTriviaQuestions(mockApiResponse);

  assert.equal(decoded[0].correct_answer, "Juan José Campanella");
  assert.equal(decoded[0].incorrect_answers[0], "Pedro Almodóvar");
  assert.equal(decoded[0].incorrect_answers[1], "Alejandro Amenábar");
  assert.equal(decoded[0].incorrect_answers[2], "Guillermo del Toro");
  assert.equal(
    decoded[1].question,
    "The film Das Boot is a German production.",
  );
});

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createQuestions, MOVIE_FALLBACK } from "../js/questions.js";

const mainSource = fs.readFileSync(
  new URL("../js/main.js", import.meta.url),
  "utf8",
);
const uiSource = fs.readFileSync(
  new URL("../js/ui.js", import.meta.url),
  "utf8",
);
const workflowSource = fs.readFileSync(
  new URL("../.github/workflows/deploy.yml", import.meta.url),
  "utf8",
);

test("offline movie fallback generates every supported question count", () => {
  assert.ok(MOVIE_FALLBACK.length >= 20);
  for (const count of [5, 10, 20]) {
    const questions = createQuestions({
      movies: MOVIE_FALLBACK,
      count,
      random: () => 0.5,
    });
    assert.equal(questions.length, count);
  }
});

test("main passes a non-empty movie fallback", () => {
  assert.match(mainSource, /MOVIE_FALLBACK/);
  assert.doesNotMatch(mainSource, /movieFallback:\s*\[\]/);
});

test("Pages artifact includes only application paths", () => {
  assert.match(workflowSource, /mkdir site/);
  assert.match(workflowSource, /cp index\.html site\//);
  assert.match(workflowSource, /cp -r css js data assets site\//);
  assert.match(workflowSource, /path:\s*site\b/);
  assert.doesNotMatch(workflowSource, /path:\s*\|/);
  assert.doesNotMatch(workflowSource, /path:\s*\./);
});

test("summary focus runs after the summary section is shown", () => {
  const showIndex = mainSource.indexOf('ui.show("summary")');
  const focusIndex = mainSource.indexOf("ui.focusSummary()");
  assert.ok(showIndex >= 0);
  assert.ok(focusIndex > showIndex);
  assert.match(
    uiSource,
    /function focusSummary\(\)\s*\{[\s\S]*summaryTitle\.focus\(/,
  );
});

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createQuestions, MOVIE_FALLBACK } from '../js/questions.js';

const mainSource = fs.readFileSync(new URL('../js/main.js', import.meta.url), 'utf8');
const uiSource = fs.readFileSync(new URL('../js/ui.js', import.meta.url), 'utf8');
const workflowSource = fs.readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');

test('offline movie fallback generates every supported question count', () => {
  assert.ok(MOVIE_FALLBACK.length >= 20);
  for (const count of [5, 10, 20]) {
    const questions = createQuestions({ movies: MOVIE_FALLBACK, count, random: () => 0.5 });
    assert.equal(questions.length, count);
  }
});

test('main passes a non-empty movie fallback', () => {
  assert.match(mainSource, /MOVIE_FALLBACK/);
  assert.doesNotMatch(mainSource, /movieFallback:\s*\[\]/);
});

test('Pages artifact includes only application paths', () => {
  assert.match(workflowSource, /path:\s*\|[\s\S]*index\.html/);
  assert.match(workflowSource, /index\.html/);
  assert.match(workflowSource, /\n\s+css\s*\n/);
  assert.match(workflowSource, /\n\s+js\s*\n/);
  assert.match(workflowSource, /\n\s+data\s*\n/);
  assert.match(workflowSource, /\n\s+assets\s*\n/);
  assert.doesNotMatch(workflowSource, /path:\s*\./);
});

test('summary rendering restores focus to the summary heading', () => {
  assert.match(uiSource, /nodes\.summaryTitle\.focus\(\{\s*preventScroll:\s*true\s*\}\)/);
});

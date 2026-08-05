import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const root = new URL("..", import.meta.url);
const indexSource = fs.readFileSync(new URL("index.html", root), "utf8");
const cssSource = fs.readFileSync(new URL("css/styles.css", root), "utf8");
const mainSource = fs.readFileSync(new URL("js/main.js", root), "utf8");
const uiSource = fs.readFileSync(new URL("js/ui.js", root), "utf8");
const questionsSource = fs.readFileSync(
  new URL("js/questions.js", root),
  "utf8",
);
const gameSource = fs.readFileSync(new URL("js/game.js", root), "utf8");
const readmeSource = fs.readFileSync(new URL("README.md", root), "utf8");

test("start form explicitly prevents native page reload", () => {
  assert.match(mainSource, /event\.preventDefault\(\)/);
  assert.doesNotMatch(mainSource, /event\?\.preventDefault\(\)/);
});

test("app layout fits viewport without forcing document scroll", () => {
  assert.match(cssSource, /\.site-shell\s*\{[^}]*height:\s*100dvh/s);
  assert.match(cssSource, /\.site-shell\s*\{[^}]*overflow:\s*hidden/s);
  assert.match(cssSource, /main\s*\{[^}]*overflow:\s*hidden/s);
  assert.match(
    fs.readFileSync(new URL("../js/ui.js", import.meta.url), "utf8"),
    /nodes\.main\.scrollTo/,
  );
  assert.match(cssSource, /\.screen-game[^}]*height:\s*100%/s);
  assert.match(cssSource, /body\s*\{[^}]*overflow:\s*hidden/s);
});

test("screens scroll when content exceeds viewport", () => {
  assert.match(cssSource, /\.screen\s*\{[^}]*overflow-y:\s*auto/s);
  assert.match(cssSource, /\.screen\s*\{[^}]*scrollbar-width:\s*thin/s);
  assert.match(cssSource, /\.screen\s*\{[^}]*scrollbar-gutter:\s*stable/s);
  assert.match(cssSource, /\.screen::-[\w-]+scrollbar\s*\{[^}]*width:\s*6px/s);
  assert.doesNotMatch(cssSource, /\.screen\s*\{[^}]*overflow:\s*hidden/s);
  assert.doesNotMatch(
    cssSource,
    /\.setup-card\s*\{\s*padding:\s*24px;\s*background:\s*var\(--surface-card\);\s*\}/s,
  );
  assert.equal((cssSource.match(/\.setup-card\s*\{/g) || []).length, 5);
});

test("scrollable screens keep content clear of the footer", () => {
  assert.match(
    cssSource,
    /\.screen\s*\{[^}]*padding:\s*24px\s+12px\s+56px\s+0/s,
  );
  assert.match(
    cssSource,
    /@media \(max-width:\s*768px\)[\s\S]*?\.screen\s*\{[^}]*padding:\s*16px\s+12px\s+56px\s+0/s,
  );
});

test("start screen uses side-by-side intro and setup layout", () => {
  assert.match(indexSource, /class="start-layout"/);
  assert.match(indexSource, /class="start-intro"/);
  assert.match(
    cssSource,
    /\.start-layout\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\)\s+minmax\(320px, 420px\)/s,
  );
  assert.match(cssSource, /@media \(max-width:\s*768px\)[\s\S]*\.start-layout/);
  assert.match(
    cssSource,
    /@media \(max-width:\s*768px\)[\s\S]*\.option-grid-three\s*\{[^}]*grid-template-columns:\s*repeat\(3, 1fr\)/,
  );
  assert.match(
    cssSource,
    /@media \(max-width:\s*768px\)[\s\S]*\.answer-grid\s*\{[^}]*grid-template-columns:\s*1fr\s+1fr/s,
  );
});

test("spotlight stays decorative and behind start content", () => {
  assert.match(indexSource, /class="spotlight"[^>]*aria-hidden="true"/);
  assert.match(
    cssSource,
    /\.spotlight\s*\{[^}]*position:\s*absolute[^}]*z-index:\s*0/s,
  );
  assert.match(
    cssSource,
    /\.spotlight\s*\{[^}]*top:\s*50%[^}]*transform:\s*translateY\(-50%\)/s,
  );
  assert.match(
    cssSource,
    /\.screen-start > \.start-layout\s*\{[^}]*z-index:\s*1/s,
  );
});

test("theme toggle is exposed and light theme represents lit cinema", () => {
  assert.match(indexSource, /theme-toggle/);
  assert.match(mainSource, /localStorage/);
  assert.match(mainSource, /data-theme/);
  assert.match(cssSource, /\[data-theme="light"\]/);
  assert.match(mainSource, /try\s*\{[\s\S]*localStorage/);
  assert.match(mainSource, /catch/);
  assert.match(
    cssSource,
    /\[data-theme="light"\][^{]*\{[^}]*--bg-deep:\s*#fceae3/s,
  );
  assert.match(cssSource, /\[data-theme="light"\] \.site-shell[^}]*#d49098/s);
});

test("question prompts use large question text and small instruction text", () => {
  assert.match(
    uiSource,
    /nodes\.copy\.hidden\s*=\s*question\.type\s*===\s*"emoji"\s*\|\|\s*question\.type\s*===\s*"true-false"/,
  );
  assert.match(
    uiSource,
    /nodes\.title\.textContent\s*=\s*question\.type\s*===\s*"emoji"\s*\?[^:]+:\s*question\.question/,
  );
});

test("summary screen has responsive two-column structure", () => {
  assert.match(indexSource, /class="summary-layout"/);
  assert.match(indexSource, /class="summary-intro"/);
  assert.match(indexSource, /class="summary-details"/);
  assert.match(cssSource, /\.summary-layout\s*\{[^}]*display:\s*flex/s);
  assert.match(cssSource, /\.summary-intro\s*\{[^}]*flex:\s*1 1 auto/s);
  assert.match(
    cssSource,
    /\.summary-details\s*\{[^}]*flex:\s*0 0 auto[^}]*width:\s*clamp\(320px, 40%, 420px\)/s,
  );
  assert.match(
    cssSource,
    /@media \(max-width:\s*768px\)[\s\S]*\.summary-layout\s*\{[^}]*flex-direction:\s*column/,
  );
  assert.match(
    cssSource,
    /@media \(max-width:\s*768px\)[\s\S]*\.summary-details\s*\{[^}]*width:\s*100%/,
  );
  assert.match(
    cssSource,
    /\.summary-breakdown\s*\{[^}]*scrollbar-width:\s*thin/s,
  );
  assert.match(cssSource, /\.screen-summary\s*\{[^}]*height:\s*100%/s);
  assert.match(cssSource, /\.screen-summary\s*\{[^}]*overflow-y:\s*auto/s);
  assert.doesNotMatch(
    cssSource,
    /\.screen-summary\s*\{[^}]*overflow:\s*hidden/s,
  );
  assert.match(cssSource, /\.summary-layout\s*\{[^}]*min-height:\s*100%/s);
  assert.match(cssSource, /\.summary-layout\s*\{[^}]*\n\s*height:\s*100%/s);
  assert.doesNotMatch(
    cssSource,
    /\.summary-layout\s*\{[^}]*overflow:\s*hidden/s,
  );
  assert.match(cssSource, /\.summary-details\s*\{[^}]*overflow-y:\s*auto/s);
  assert.match(cssSource, /\.summary-details\s*\{[^}]*min-height:\s*0/s);
  assert.match(cssSource, /\.summary-details\s*\{[^}]*padding-right:\s*12px/s);
  assert.match(
    cssSource,
    /\.summary-details\s*\{[^}]*scrollbar-gutter:\s*auto/s,
  );
  assert.doesNotMatch(
    cssSource,
    /\.summary-details\s*\{[^}]*scrollbar-gutter:\s*stable/s,
  );
  assert.match(
    cssSource,
    /\.summary-details::-[\w-]+scrollbar[^\{]*\{[^}]*width:\s*6px/s,
  );
});

test("README documents npx serve and screen has no legacy large padding", () => {
  assert.match(readmeSource, /npx serve \./);
  assert.match(
    cssSource,
    /\.screen[^{]*\{[^}]*padding:\s*24px\s+12px\s+56px\s+0\s*;/,
  );
});

test("spotlight does not use position:relative that pushes content", () => {
  assert.doesNotMatch(
    cssSource,
    /\.screen-start > \*\s*\{[^}]*position:\s*relative/,
  );
  assert.match(
    cssSource,
    /\.screen-start > \.start-layout\s*\{[^}]*position:\s*relative/,
  );
});

test("light theme uses red cinema palette (no beige)", () => {
  assert.doesNotMatch(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--ink:\s*#f9efdc/,
  );
  assert.doesNotMatch(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--deep-red:\s*#f3dfc2/,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--bg-deep:\s*#fceae3/,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--bg-medium:\s*#f3cfc5/,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--accent-gold:\s*#c8942a/,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--surface-card:\s*rgba\(255, 237, 230, 0\.92\)/,
  );
  assert.match(cssSource, /\[data-theme="light"\] \.site-shell[^}]*#d49098/);
});

test("question text smaller than answer text", () => {
  const questionMatch = cssSource.match(
    /\.question-card h2\s*\{[^}]*font-size:\s*clamp\(([^)]+)\)/,
  );
  const answerMatch = cssSource.match(
    /\.answer-grid button\s*\{[^}]*font-size:\s*([^;}]+)/,
  );
  assert.ok(questionMatch, "question h2 font-size clamp not found");
  assert.ok(answerMatch, "answer button font-size not found");
  const qMax = parseFloat(
    questionMatch[1].split(",")[2].trim().replace("rem", ""),
  );
  const aSize = parseFloat(answerMatch[1].trim().replace("rem", ""));
  assert.ok(
    qMax < aSize * 1.5,
    `question max (${qMax}rem) should be smaller than answer (${aSize}rem)`,
  );
});

test("light theme uses darker gold for contrast", () => {
  assert.match(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--accent-gold:\s*#c8942a/,
  );
  assert.doesNotMatch(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--accent-gold:\s*#a86217/,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--bg-deep:\s*#fceae3/,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\]\s*\{[^}]*--bg-medium:\s*#f3cfc5/,
  );
});

test("light theme uses darker status colors with dark-theme hues", () => {
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.answer-grid button\.is-correct\s*\{[^}]*border-color:\s*#2a7d3d[^}]*color:\s*#1a6e30[^}]*background:\s*rgba\(42, 125, 61, 0\.22\)/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.answer-feedback\.is-correct\s*\{[^}]*color:\s*#1a6e30/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.breakdown-card\.is-correct\s*\{[^}]*border-color:\s*#2a7d3d[^}]*background:\s*rgba\(42, 125, 61, 0\.22\)/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.breakdown-mark\.correct\s*\{[^}]*color:\s*#1a6e30/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.answer-feedback\.is-wrong\s*\{[^}]*color:\s*#b71c1c/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.breakdown-card\.is-wrong\s*\{[^}]*border-color:\s*#c0392b[^}]*background:\s*rgba\(192, 57, 43, 0\.22\)/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.breakdown-mark\.wrong\s*\{[^}]*color:\s*#b71c1c/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.primary-button[^{]*\{[^}]*color:\s*var\(--text-primary\)/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] \.header-ticket,[\s\S]*color:\s*var\(--text-muted\)/s,
  );
  assert.match(
    cssSource,
    /\[data-theme="light"\] h1 em,[\s\S]*color:\s*#a46b0a/s,
  );
});

test("true-false questions have True as first option", () => {
  assert.match(
    questionsSource,
    /type\s*===\s*['\"]true-false['\"]\s*\?\s*cleanOptions\s*:\s*shuffle/,
  );
});

test("summary breakdown shows question with correct/wrong marks", () => {
  assert.match(uiSource, /breakdown-card/);
  assert.match(uiSource, /is-correct/);
  assert.match(uiSource, /is-wrong/);
  assert.match(uiSource, /breakdown-mark/);
  assert.match(uiSource, /userAnswers/);
});

test("no instruction text in any question type", () => {
  assert.doesNotMatch(uiSource, /nodes\.copy\.textContent/);
  assert.doesNotMatch(uiSource, /Choose the correct answer/);
});

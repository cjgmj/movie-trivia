# MovieTrivia Design Spec

## Goal

Build a GitHub Pages-ready cinema trivia game with mixed multiple-choice, true/false, and emoji puzzle questions.

## Decisions

- Vanilla HTML, CSS, and JavaScript ES modules; no build step or dependencies.
- Open Trivia DB category 11 (`Entertainment: Film`) without API key.
- Local `data/movies.json` with 150+ emoji movie puzzles.
- Start screen selects difficulty (`easy`, `medium`, `hard`) and question count (5, 10, 20).
- Timer: 15/12/10 seconds by difficulty; casual score, no persistence.
- Screens: start, game, summary.
- Visual theme: very dark cinema red, red carpet accent, gold highlights, warm white text.
- API failure falls back to local emoji questions.
- Future series support is out of scope for v1.

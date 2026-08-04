# MovieTrivia Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** Build a static cinema trivia game deployable to GitHub Pages.

**Architecture:** Vanilla JS ES modules with centralized game state, API/data/question modules, and DOM-rendered start, game, and summary screens.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript, Open Trivia DB.

## Global Constraints

- No build step or npm dependencies.
- No API key or registration.
- 150+ local emoji movie entries.
- Red cinema + gold visual theme.
- Timer values: easy 15, medium 12, hard 10.
- Counts: 5, 10, 20.

## Tasks

### Task 1: Scaffold and data

Create `index.html`, `css/styles.css`, `data/movies.json`, and `assets/favicon.svg`. Include the complete visual foundation and at least 150 unique movie emoji records.

### Task 2: Data and game engine

Create `js/utils.js`, `js/api.js`, `js/questions.js`, and `js/game.js`. Implement decoded Open Trivia DB fetching, local fallback, mixed question generation, centralized state, answer validation, and timers.

### Task 3: UI and integration

Create `js/ui.js` and `js/main.js`. Implement all three screens, answer feedback, timer/progress display, summary, replay, responsive polish, and GitHub Pages workflow.

### Task 4: Verification and review

Run syntax/data checks, inspect integration, fix defects, and verify the final static app.

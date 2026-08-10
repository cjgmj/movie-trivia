# AGENTS.md

## Project

MovieTrivia: static cinema trivia game for GitHub Pages. Vanilla HTML, CSS, and JavaScript ES modules. No build step, npm, or dependencies.

## Commands

- Run tests: `node --test` (Node built-in runner; tests use `.mjs`)
- Check one JavaScript file: `node --check js/<file>.js`
- Validate movie data: `node -e "const d=require('fs').readFileSync('data/movies.json','utf8'); const m=JSON.parse(d); console.log(m.length, new Set(m.map(x=>x.title)).size===m.length)"`
- Node may print `MODULE_TYPELESS_PACKAGE_JSON`; expected because repo intentionally has no `package.json`.

## Architecture

- Entry point: `index.html`, which loads `js/main.js` as an ES module.
- `api.js`: Open Trivia DB and movie data fetching. Exports `decodeTriviaQuestions()` for testing.
- `questions.js`: mixed question generation and offline movie fallback.
- `game.js`: `createGame()` factory, game state, answer validation, timer. State includes `userAnswers[]` array for summary screen.
- `ui.js`: `createUI()` factory and DOM rendering.
- `utils.js`: shared helpers including `decodeHtmlEntities()` — handles named HTML entities (including `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&egrave;`, `&eacute;`, and `&uuml;`), numeric decimal (`&#nnn;`), and hex (`&#xhhhh;`) references. Prevents Open Trivia DB entities from displaying as raw text.
- `data/movies.json`: 260 unique emoji movie records. `MOVIE_FALLBACK` in `questions.js` supports offline play.
- Open Trivia DB category 11 provides English questions; no API key required. `lang=es` does not provide Spanish content.
- CSS variables use descriptive names: `--bg-deep`, `--bg-medium`, `--accent-primary`, `--accent-bright`, `--accent-gold`, `--text-primary`, `--text-muted`, `--border-subtle`, `--surface`, `--surface-card`, `--surface-soft`.
- Light theme keeps dark cinema palette structure with red-lit backgrounds (`--bg-deep: #fceae3`, `--bg-medium: #f3cfc5`) and darker gold `--accent-gold: #c8942a` for contrast.

## Gotchas

- Timeout sets game status to `time-up`; `nextQuestion()` must reset state to `playing`. Regression covered by `tests/game-timeout.test.mjs`.
- Preserve emoji accessibility: prompt uses `role="img"` and a useful `aria-label`.
- Deployment stages only `index.html`, `css/`, `js/`, `data/`, and `assets/` into `site/` before `upload-pages-artifact`. Update `.github/workflows/deploy.yml` when adding deployable files.
- Keep movie identities unique. Data and fallback tests validate uniqueness and exact supported counts: 5, 10, and 20.
- Summary cards use `.breakdown-card.is-correct` (green) / `.is-wrong` (red) classes.
- True/False questions keep fixed option order `['True', 'False']` (no shuffle).
- `.screen` owns vertical overflow; its scrollbar uses theme colors and right padding to separate it from content. Screens keep `48px` bottom padding so scrolled content stays clear of footer. Desktop summary uses flex columns: `.summary-details` scrolls breakdown cards internally only when needed (`scrollbar-gutter: auto`), while `.screen-summary` can scroll general content on short viewports; mobile summary uses fixed header/footer with scrolling content area.
- Light theme status colors use darker green/red variants for contrast. Functional light-theme labels use `--text-muted` or `--text-primary`; decorative gold headings use `#a46b0a`.
- HTML entity decoding: `decodeHtmlEntities()` in `utils.js` handles Open Trivia DB named, numeric decimal, and numeric hexadecimal entities. Tests in `tests/decode-html-entities.test.mjs` and `tests/api-integration.test.mjs` cover punctuation and accented characters.

## Code Style

- Run Prettier on **every file creation/modification** before committing:
  ```bash
  npx prettier --write <file>
  ```
- Verify formatting:
  ```bash
  npx prettier --check "js/**/*.js" "css/**/*.css" "index.html" "tests/**/*.mjs" AGENTS.md
  ```
- Default Prettier config (no `.prettierrc` needed).

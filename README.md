# MovieTrivia

Static cinema trivia game for GitHub Pages.

**Play now:** https://cjgmj.github.io/movie-trivia/

## Features

- **Mixed question types**: Multiple choice, True/False, and emoji puzzles
- **Three difficulties**: Easy (15s), Medium (12s), Hard (10s)
- **Flexible length**: 5, 10, or 20 questions
- **Offline fallback**: 260+ local emoji movie puzzles when API unavailable
- **Theme toggle**: Dark cinema mode & light red "lights on" mode
- **Styled scrolling**: Theme-colored thin scrollbars with reserved content spacing
- **Summary scrolling**: Desktop keeps score visible while breakdown cards scroll independently
- **Short viewport support**: Summary actions remain reachable when viewport height is limited
- **Flexible summary layout**: Flex columns preserve internal card scroll and grow instead of clipping intro controls on short screens
- **Footer spacing**: Scrolled content keeps breathing room above the footer
- **Responsive**: Works on mobile, tablet, desktop
- **Summary screen**: Question-by-question breakdown with correct/incorrect marks
- **HTML entity support**: Properly decodes punctuation and accented entities (e.g., `&quot;` → `"`, `&eacute;` → `é`, `&uuml;` → `ü`) from Open Trivia DB

## Run locally

ES modules require HTTP or HTTPS; opening `index.html` with `file://` triggers browser CORS errors.

### Python

```bash
python -m http.server 3000
```

Open `http://localhost:3000/`.

### VS Code

Use the **Live Server** extension and open `index.html` with Live Server.

### npx serve

```bash
npx serve .
```

Open `http://localhost:3000/`.

## Deployment

Push to `master`. GitHub Actions deploys `index.html`, `css/`, `js/`, `data/`, and `assets/` to GitHub Pages over HTTPS.

## Development

```bash
# Run tests
node --test

# Check a JS file
node --check js/<file>.js

# Validate movie data
node -e "const d=require('fs').readFileSync('data/movies.json','utf8'); const m=JSON.parse(d); console.log(m.length, new Set(m.map(x=>x.title)).size===m.length)"

# Format code
npx prettier --write "js/**/*.js" "css/**/*.css" "index.html" "tests/**/*.mjs" AGENTS.md
```

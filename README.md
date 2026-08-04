# MovieTrivia

Static cinema trivia game for GitHub Pages.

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

# Portfolio — Miguel Angel Santivañez López

Plain HTML / CSS / JS portfolio. No build step, no dependencies to install.

## Structure

```
index.html        home page
work.html         full project archive, filterable by category
about.html        bio + credentials + LinkedIn
project.html      dynamic project template (reads ?slug=... and renders from js/data.js)
css/style.css     all styles
js/data.js        all project content (edit this file to add/update projects)
js/main.js        rendering logic (grid, filters, project page)
images/           project photos and drawings
```

## Editing content

Open `js/data.js` in VS Code. Each project is one object in the `PROJECTS` array:

```js
{
  slug: "your-project-slug",      // used in the URL: project.html?slug=your-project-slug
  title: "Project Title",
  category: "U",                  // U = Urbanism, A = Architecture, L = Landscape, R = Research
  year: "2024",
  location: "City, Country",
  program: "...",
  role: "...",
  credits: "...",
  cover: "images/your-cover.jpg", // shown on grid cards
  images: ["images/1.jpg", "images/2.jpg"], // full gallery on the project page
  summary: "One-line description for the card overlay/SEO.",
  description: ["Paragraph 1", "Paragraph 2", "Paragraph 3"]
}
```

Add a new project by copying an existing object, changing every field, and dropping matching images into `images/`. No other file needs to change — the grid, filters, and project page all read from this array automatically.

## Running locally

Since this uses `fetch`-free vanilla JS (no CORS issues), you can just open `index.html` directly in a browser, or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `portfolio`).
2. In this folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**, set **Source** to `main` branch, `/ (root)` folder, and save.
4. Your site will be live at `https://<your-username>.github.io/portfolio/` within a minute or two.

## Notes

- Images have been resized/compressed for the web (max width 1800px, ~78% JPEG quality) to keep the repo light and pages fast.
- The category system (U/A/L/R) is the single visual identity element used throughout — colored dots in the nav, cards, and project pages.
- Fonts are loaded from Google Fonts (Archivo Black, Fraunces, IBM Plex Mono) via CDN — no local font files needed.

# Multi-Page Resume & Bio-data Website

A responsive static website built with semantic **HTML5**, **CSS3** (Flexbox, Grid, Light/Dark themes, and `@media print`), **JavaScript**, and **jQuery**.

## Pages Included

- `index.html` — Home / Profile overview with quick navigation and theme switcher
- `resume.html` — Curriculum Vitae with education table, skill bars, experience timeline, filterable projects, and print-to-PDF support
- `biodata.html` — Structured tabular Bio-data with inline browser customization (`localStorage`) and print support
- `contact.html` — Inquiry form with jQuery validation, character counter, and FAQ accordion
- `css/style.css` — Shared responsive and print stylesheet
- `js/main.js` — jQuery + JavaScript interactivity

## Hosting on a Cloud Platform

Because this is a pure static site (`HTML`/`CSS`/`JS`), it can be hosted for free on any static cloud platform:

### Option 1: Netlify (Fastest — Drag & Drop or CLI)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `Resume` folder onto the page to get a live HTTPS URL immediately.
2. Or deploy via CLI (`npm install -g netlify-cli` then `netlify deploy --prod --dir=.`).

### Option 2: Vercel
1. Install Vercel CLI (`npm install -g vercel`) and run `vercel --prod` inside this folder, or connect a GitHub repository in the Vercel dashboard.

### Option 3: GitHub Pages
1. Initialize Git and push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Add multi-page Resume and Bio-data website"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. In the GitHub repository, go to **Settings → Pages**, select **Deploy from a branch** (`main` / `/ (root)`), and save.

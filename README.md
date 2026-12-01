# Poinunganba Seram — Portfolio Website

A fast, responsive, single-page static portfolio website for freelance web development.

## File Structure

- `index.html` — Semantic page structure and sections
- `styles.css` — Mobile-first light theme, layout, and responsive styles
- `script.js` — Editable `SITE_CONFIG` object, project card rendering, and mobile navigation
- `assets/` — Project preview images (`cafe-hero.svg`, `coffee-cafe-hero.svg`, `clinic-hero.svg`, `favicon.svg`)
- `demos/` — Anonymized interactive demo websites (`cafe-demo.html`, `coffee-bakery-demo.html`, `dental-clinic-demo.html`, `demo-base.css`)
- `README.md` — Editing and deployment guide

## How to Edit Content

All contact details and project cards live in one place at the top of `script.js` inside `SITE_CONFIG`.

### 1. Update Contact Details

Open `script.js` and edit `SITE_CONFIG.contact`:

```js
contact: {
  email: "hello@example.com",
  whatsappNumber: "910000000000", // Country code + number, digits only
  whatsappMessage: "Hi, I'd like to discuss a website project.",
  github: "https://github.com/serampoinu-create",
}
```

### 2. Update or Add Projects

Edit `SITE_CONFIG.projects` in `script.js`:

- `title`: Project type or anonymized demo title
- `description`: One-line client-focused summary
- `image`: Path to image inside `assets/` (e.g., `"assets/cafe-hero.svg"`)
- `imageAlt`: Accessible description of the preview image
- `tags`: Array of tech tags (e.g., `["HTML", "CSS", "JavaScript"]`)
- `liveUrl`: Live website URL (`"Live demo"` button). Leave as `""` until deployed under a neutral URL.
- `codeUrl`: GitHub repository URL (`"Code"` button). Leave as `""` to hide the button.

### 3. Replace Placeholder Project Previews

Save screenshots inside `assets/` (for example `assets/cafe-hero.png`) and update the corresponding `image` path in `SITE_CONFIG.projects`.

### 4. Update About, Services, Skills, or Certifications

Those static sections are located in `index.html` and can be edited directly in plain HTML.

## Local Preview

Run a local static server from the project folder:

```bash
npx serve .
```

Or with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:3000` (for `serve`) or `http://localhost:8000` (for Python).

## Deploy to Vercel

Option 1 — Vercel CLI:

```bash
vercel --prod
```

Option 2 — Drag and drop the `portfolio` folder directly into the Vercel dashboard.

# Archie — Portfolio

A dark-themed React portfolio with teal accents.

## Quick Start

```bash
npm install
npm start
```

Then open http://localhost:3000

## Customize Your Content

All your personal info, projects, and experience live in one file:

```
src/data.js
```

Edit this file to update:
- Your name, role, email, GitHub, LinkedIn
- Hero tagline
- About paragraphs and skill tags
- Projects (title, description, stack, links)
- Work experience

## Project Structure

```
portfolio/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   └── Contact.jsx
│   ├── data.js             # ← EDIT THIS to customize content
│   ├── index.css           # Global styles & CSS variables
│   ├── index.js            # React entry point
│   └── App.js              # Root component
└── package.json
```

## Changing the Color Accent

In `src/index.css`, update these CSS variables:

```css
--teal: #1D9E75;
--teal-light: #5DCAA5;
--teal-dim: #0F6E56;
```

## Deploy for Free

**GitHub Pages:**
```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d build"
npm run build && npm run deploy
```

**Netlify:**
```bash
npm run build
# Drag and drop the /build folder to netlify.com/drop
```

**Vercel:**
```bash
npm install -g vercel
vercel
```
# portfolio

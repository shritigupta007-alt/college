# Experiment 4: SEO & Accessibility Optimization

## Objective
Optimize a given webpage for SEO and accessibility by implementing semantic HTML, proper heading structure, and meta tags.

## Files
- [before.html](./before.html) — Unoptimized baseline (`<div>` soup, missing `lang`, skipped `h4`/`h5`, missing `alt`, clickable `<div>` instead of `<button>`, no meta tags)
- [index.html](./index.html) — Optimized page with semantic landmarks, sequential headings (`h1` → `h2` → `h3`), SEO/OpenGraph/JSON-LD meta tags, skip link, `<label>` association, and high-contrast focus outlines
- [styles.css](./styles.css) — Accessible contrast and visible `:focus-visible` outlines

## Key Improvements
1. **Semantic Landmarks**: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`.
2. **Heading Structure**: Single `<h1>` followed by `<h2>` and `<h3>` without skipping levels.
3. **SEO Metadata**: `<title>`, `meta[name="description"]`, `robots`, `canonical`, Open Graph tags, and JSON-LD `Article` schema.
4. **Accessibility**: `lang="en"`, skip-to-content link, descriptive `alt` text, explicit `<label for="...">`, and native `<button type="submit">`.

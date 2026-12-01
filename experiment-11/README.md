# Experiment 11: Website Performance Optimization

## Objective
Optimize an existing website by implementing caching, minification of CSS/JS, and lazy loading of images.

## Optimizations Implemented
1. **Minification (`build.js`)**: Strips comments and whitespace from `src/styles.css` and `src/app.js` into `dist/styles.min.css` and `dist/app.min.js`.
2. **HTTP Caching & Compression (`server.js`)**: Uses `compression` (gzip) plus `Cache-Control: public, max-age=31536000, immutable` and `ETag` for static assets, and `no-cache` for HTML.
3. **Lazy Loading (`src/index.html`)**: Uses `loading="lazy"` and `decoding="async"` on gallery images.

## How to Run
```bash
npm install
npm run build
npm test
npm start
```

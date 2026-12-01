# Experiment 1: GitHub Repository, Branching, Merging & GitHub Pages

## Objective
Set up a GitHub repository for a project, create branches, merge changes, and use GitHub Pages for hosting a simple static site.

## Files
- [index.html](./index.html) — Static landing page describing the workflow
- [styles.css](./styles.css) — Responsive light/dark styling
- [script.js](./script.js) — Interactive theme switcher
- [../.github/workflows/pages.yml](../.github/workflows/pages.yml) — GitHub Actions workflow to publish `experiment-01` to GitHub Pages

## Git Commands Used
```bash
# 1. Initialize repository on main
git init -b main
git add README.md .gitignore
git commit -m "chore: initialize web development experiments repository"

# 2. Create a feature branch and commit Experiment 1
git checkout -b feature/experiment-01
git add experiment-01 .github/workflows/pages.yml
git commit -m "feat(exp-01): add static site and GitHub Pages workflow"

# 3. Switch back to main and merge the branch
git checkout main
git merge --no-ff feature/experiment-01 -m "merge: integrate feature/experiment-01 into main"

# 4. Push to GitHub
git remote add origin https://github.com/shritigupta007-alt/web-dev-experiments.git
git push -u origin main
```

## Enabling GitHub Pages
1. Open the repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (uses `.github/workflows/pages.yml`), or deploy from branch `main` and folder `/experiment-01`.

# Experiment 10: Static (Netlify) & Dynamic (Heroku / AWS) Deployment

## Objective
Deploy a static website on Netlify and a dynamic website on Heroku or AWS.

## Structure
- [static-netlify/](./static-netlify) — Static website with `netlify.toml` and `_redirects`
- [dynamic-app/](./dynamic-app) — Dynamic Node.js + Express app with `Procfile` (Heroku), `Dockerfile` & `Dockerrun.aws.json` (AWS)

## 1. Deploy Static Site to Netlify
```bash
cd static-netlify
npx netlify-cli deploy --prod --dir=.
```
Or drag-and-drop `static-netlify/` into [app.netlify.com/drop](https://app.netlify.com/drop).

## 2. Deploy Dynamic App to Heroku
```bash
cd dynamic-app
heroku create my-dynamic-exp10-app
git subtree push --prefix experiment-10/dynamic-app heroku main
```

## 3. Deploy Dynamic App to AWS (Elastic Beanstalk / App Runner)
```bash
cd dynamic-app
eb init -p node.js-20 exp10-dynamic-app
eb create exp10-env
```
Or build and push the `Dockerfile` to Amazon ECR and deploy via AWS App Runner on port `8080`.

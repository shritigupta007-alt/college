# Experiment 12: Full-Stack MERN Deployment (AWS / Heroku)

## Objective
Deploy a full-stack MERN (MongoDB, Express, React, Node.js) application on a cloud platform like AWS or Heroku.

## Architecture
- `client/` — React + Vite SPA built into `client/dist/`
- `server/` — Express.js + Mongoose REST API (`/api/items`, `/api/health`) that also serves `client/dist/` in production
- `Procfile` — Heroku process entry (`web: node server/src/server.js`)
- `Dockerfile` & `Dockerrun.aws.json` — Containerized production build for AWS Elastic Beanstalk / App Runner / ECS

## Local Setup
```bash
npm run install-all
npm run build
npm test
# Set MONGODB_URI in .env (e.g. MongoDB Atlas), then:
npm start
```

## Deploy to Heroku
```bash
heroku create my-mern-exp12-app
heroku config:set MONGODB_URI="mongodb+srv://<user>:<password>@cluster.mongodb.net/exp12_mern" NODE_ENV=production
git subtree push --prefix experiment-12 heroku main
```

## Deploy to AWS (App Runner / Elastic Beanstalk)
1. Build and push the multi-stage `Dockerfile` to Amazon ECR, then deploy on AWS App Runner on port `5000` with `MONGODB_URI` configured as an environment variable.
2. Or zip `experiment-12/` and deploy to AWS Elastic Beanstalk using `Dockerrun.aws.json`.

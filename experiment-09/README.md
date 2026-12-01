# Experiment 9: User Authentication with Node.js, Express, MongoDB & JWT

## Objective
Implement user authentication in a web app using Node.js, Express.js, MongoDB, and JWT for secure login/logout functionality.

## Files
- [src/models/User.js](./src/models/User.js) — Mongoose `User` schema with `bcryptjs` password hashing
- [src/middleware/auth.js](./src/middleware/auth.js) — JWT verification middleware & logout token revocation check
- [src/routes/auth.js](./src/routes/auth.js) — `/register`, `/login`, `/logout`, and protected `/me` routes
- [public/index.html](./public/index.html) — Frontend auth test UI
- [test/auth.test.js](./test/auth.test.js) — Automated integration tests

## How to Run
1. Copy `.env.example` to `.env` and set `MONGODB_URI` & `JWT_SECRET`.
2. Install dependencies, run tests, and start the server:
```bash
npm install
npm test
npm start
```

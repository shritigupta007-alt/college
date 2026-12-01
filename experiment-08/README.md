# Experiment 8: Book Collection RESTful CRUD API

## Objective
Build a simple RESTful API using Node.js and Express.js for managing a book collection (CRUD operations).

## Endpoints
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/books` | List all books (supports `?q=` search) |
| `GET` | `/api/books/:id` | Get a single book by ID |
| `POST` | `/api/books` | Add a new book (`title`, `author`, optional `year`) |
| `PUT` | `/api/books/:id` | Update an existing book |
| `DELETE` | `/api/books/:id` | Delete a book |

## How to Run & Test
```bash
npm install
npm test
npm start
```

import express from "express";

const INITIAL_BOOKS = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt & David Thomas", year: 1999 },
];

export function createBookApp(seedBooks = INITIAL_BOOKS) {
  const app = express();
  app.use(express.json());

  let books = seedBooks.map((b) => ({ ...b }));
  let nextId = books.reduce((max, b) => Math.max(max, b.id), 0) + 1;

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", count: books.length });
  });

  // Read all books (with optional author/title search query)
  app.get("/api/books", (req, res) => {
    const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
    if (!q) return res.json(books);
    const filtered = books.filter(
      (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
    return res.json(filtered);
  });

  // Read a single book by ID
  app.get("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    return res.json(book);
  });

  // Create a new book
  app.post("/api/books", (req, res) => {
    const { title, author, year } = req.body ?? {};
    if (!title || typeof title !== "string" || !author || typeof author !== "string") {
      return res.status(400).json({ error: "Both 'title' and 'author' strings are required." });
    }

    const newBook = {
      id: nextId++,
      title: title.trim(),
      author: author.trim(),
      year: Number.isInteger(year) ? year : null,
    };
    books.push(newBook);
    return res.status(201).json(newBook);
  });

  // Update an existing book
  app.put("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Book not found" });
    }

    const { title, author, year } = req.body ?? {};
    if (!title || typeof title !== "string" || !author || typeof author !== "string") {
      return res.status(400).json({ error: "Both 'title' and 'author' strings are required." });
    }

    books[index] = {
      id,
      title: title.trim(),
      author: author.trim(),
      year: year === undefined ? books[index].year : Number.isInteger(year) ? year : null,
    };
    return res.json(books[index]);
  });

  // Delete a book
  app.delete("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Book not found" });
    }
    const [removed] = books.splice(index, 1);
    return res.json({ deleted: removed });
  });

  return app;
}

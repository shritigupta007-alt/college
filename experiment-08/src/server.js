import { createBookApp } from "./app.js";

const PORT = process.env.PORT || 3001;
const app = createBookApp();

app.listen(PORT, () => {
  console.log(`Books REST API running on http://localhost:${PORT}`);
});

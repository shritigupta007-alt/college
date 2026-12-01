const toggleBtn = document.getElementById("theme-toggle");
const statusLine = document.getElementById("status-line");

toggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  statusLine.textContent = isDark
    ? "Dark theme enabled • Static site active."
    : "Light theme enabled • Static site active.";
});

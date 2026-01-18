// Burger Menu
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Random quote (Motivational Spark API)
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");

if (quoteText) {
  fetch("https://motivational-spark-api.vercel.app/api/quotes/random")
    .then(response => response.json())
    .then(data => {
      const text =
        data.quote ||
        data.text ||
        data.content ||
        (data.data && (data.data.quote || data.data.text));
      const author =
        data.author ||
        data.by ||
        (data.data && (data.data.author || data.data.by));

      quoteText.textContent = text || "Take a breath and keep going.";
      if (quoteAuthor) {
        quoteAuthor.textContent = author ? `- ${author}` : "";
      }
    })
    .catch(() => {
      quoteText.textContent = "Stay steady. Small steps add up.";
      if (quoteAuthor) {
        quoteAuthor.textContent = "";
      }
    });
}

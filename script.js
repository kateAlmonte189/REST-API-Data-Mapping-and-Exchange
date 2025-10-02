const API_KEY = "F+QKxursxKljTZVuLm+C3A==ue4CoakZMMBOEoIG";
const API_URL = "https://api.api-ninjas.com/v1/recipe?query=";

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", async () => {
  const query = searchInput.value.trim();
  if (!query) {
    alert("Please enter a search term!");
    return;
  }

  try {
    const res = await fetch(API_URL + encodeURIComponent(query), {
      method: "GET",
      headers: {
        "X-Api-Key": API_KEY
      }
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    displayResults(data);
  } catch (error) {
    console.error("Error fetching recipes:", error);
    resultsDiv.innerHTML = "<p>⚠️ Failed to load results.</p>";
  }
});

function displayResults(recipes) {
  resultsDiv.innerHTML = ""; // clear previous results

  if (!recipes || recipes.length === 0) {
    resultsDiv.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  recipes.forEach(recipe => {
    const div = document.createElement("div");
    div.classList.add("recipe-card");

    div.innerHTML = `
      <h3>${recipe.title}</h3>
      <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
      <p><strong>Instructions:</strong> ${recipe.instructions}</p>
    `;

    resultsDiv.appendChild(div);
  });
}

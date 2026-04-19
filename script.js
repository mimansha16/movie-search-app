const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const moviesContainer = document.getElementById("movies-container");

const API_KEY = "d11f069f";

searchBtn.addEventListener("click", () => {
  const movieName = searchInput.value;

  fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`)
    .then(response => response.json())
    .then(data => {
      displayMovies(data.Search);
    });
});

function displayMovies(movies) {
  moviesContainer.innerHTML = "";

  movies.forEach(movie => { 
    const movieDiv = document.createElement("div");
    movieDiv.classList.add("movie");

    movieDiv.innerHTML = `
      <img src="${movie.Poster}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;

    moviesContainer.appendChild(movieDiv);
  });
}

searchInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});




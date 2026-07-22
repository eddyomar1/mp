let allGames = [];

function renderGrid(games) {
  const grid = document.getElementById("catalog-grid");
  grid.innerHTML = "";

  if (games.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No se encontraron juegos con esos filtros.";
    grid.appendChild(empty);
    return;
  }

  games.forEach((game, index) => {
    grid.appendChild(createGameCard(game));

    if ((index + 1) % 6 === 0 && index !== games.length - 1) {
      const adSlot = document.createElement("div");
      adSlot.className = "ad-placeholder ad-placeholder-infeed";
      adSlot.dataset.slot = "2222222222";
      grid.appendChild(adSlot);
      initAdSlot(adSlot);
    }
  });
}

function applyFilters() {
  const search = document.getElementById("search").value.trim().toLowerCase();
  const genre = document.getElementById("filter-genre").value;
  const platform = document.getElementById("filter-platform").value;

  const filtered = allGames.filter((g) => {
    const matchesSearch = !search || g.title.toLowerCase().includes(search);
    const matchesGenre = !genre || g.genre === genre;
    const matchesPlatform = !platform || g.platform === platform;
    return matchesSearch && matchesGenre && matchesPlatform;
  });

  renderGrid(filtered);
}

function populateFilterOptions() {
  const genreSelect = document.getElementById("filter-genre");
  const platformSelect = document.getElementById("filter-platform");

  GENRES.forEach((g) => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    genreSelect.appendChild(opt);
  });

  PLATFORMS.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    platformSelect.appendChild(opt);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  allGames = listGames();
  populateFilterOptions();
  renderGrid(allGames);

  document.getElementById("search").addEventListener("input", applyFilters);
  document.getElementById("filter-genre").addEventListener("change", applyFilters);
  document.getElementById("filter-platform").addEventListener("change", applyFilters);
});

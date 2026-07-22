document.addEventListener("DOMContentLoaded", () => {
  const games = listGames().slice(0, 4);
  const grid = document.getElementById("featured-grid");

  if (games.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Todavía no hay juegos. ¡Subí el primero!";
    grid.appendChild(empty);
    return;
  }

  games.forEach((game) => grid.appendChild(createGameCard(game)));
});

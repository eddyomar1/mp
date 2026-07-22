document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const game = id ? getGameById(id) : null;

  const content = document.getElementById("detail-content");
  const notFound = document.getElementById("not-found");

  if (!game) {
    content.hidden = true;
    notFound.hidden = false;
    return;
  }

  document.title = game.title + " — GameHub";

  const img = document.getElementById("detail-image");
  img.src = game.imageUrl || PLACEHOLDER_IMG;
  img.alt = game.title;
  img.onerror = () => {
    img.onerror = null;
    img.src = PLACEHOLDER_IMG;
  };

  document.getElementById("detail-title").textContent = game.title;
  document.getElementById("detail-genre").textContent = game.genre;
  document.getElementById("detail-platform").textContent = game.platform;
  document.getElementById("detail-year").textContent = game.year || "N/D";
  document.getElementById("detail-description").textContent = game.description;

  document.getElementById("delete-btn").addEventListener("click", () => {
    if (confirm('¿Seguro que querés eliminar "' + game.title + '"? Esta acción no se puede deshacer.')) {
      deleteGame(game.id);
      window.location.href = "catalogo.html";
    }
  });
});

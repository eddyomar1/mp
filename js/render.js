const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">' +
      '<rect width="100%" height="100%" fill="#1c2029"/>' +
      '<text x="50%" y="50%" fill="#565d6b" font-family="sans-serif" font-size="20" text-anchor="middle" dominant-baseline="middle">Sin imagen</text>' +
      "</svg>"
  );

function createGameCard(game) {
  const card = document.createElement("a");
  card.className = "game-card";
  card.href = "detalle.html?id=" + encodeURIComponent(game.id);

  const img = document.createElement("img");
  img.src = game.imageUrl || PLACEHOLDER_IMG;
  img.alt = game.title;
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null;
    img.src = PLACEHOLDER_IMG;
  };

  const body = document.createElement("div");
  body.className = "game-card-body";

  const title = document.createElement("h3");
  title.textContent = game.title;

  const meta = document.createElement("div");
  meta.className = "game-card-meta";

  const genreBadge = document.createElement("span");
  genreBadge.className = "badge";
  genreBadge.textContent = game.genre;

  const platformBadge = document.createElement("span");
  platformBadge.className = "badge badge-outline";
  platformBadge.textContent = game.platform;

  meta.append(genreBadge, platformBadge);
  body.append(title, meta);
  card.append(img, body);
  return card;
}

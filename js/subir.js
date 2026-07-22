document.addEventListener("DOMContentLoaded", () => {
  const genreSelect = document.getElementById("genre");
  const platformSelect = document.getElementById("platform");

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

  const form = document.getElementById("upload-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const genre = genreSelect.value;
    const platform = platformSelect.value;
    const year = document.getElementById("year").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();

    if (!title || !description || !genre || !platform) {
      feedback.textContent = "Completá los campos obligatorios: título, descripción, género y plataforma.";
      feedback.className = "form-feedback form-feedback-error";
      return;
    }

    const game = addGame({
      title,
      description,
      genre,
      platform,
      year: year ? Number(year) : null,
      imageUrl: imageUrl || null
    });

    feedback.textContent = "¡Juego subido con éxito! Redirigiendo...";
    feedback.className = "form-feedback form-feedback-success";

    setTimeout(() => {
      window.location.href = "detalle.html?id=" + encodeURIComponent(game.id);
    }, 900);
  });
});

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
  const submit = form.querySelector('button[type="submit"]');
  const feedback = document.getElementById("form-feedback");
  let redirectTimer;

  // Al volver con Atrás, el navegador puede restaurar el formulario ya enviado.
  window.addEventListener("pagehide", () => clearTimeout(redirectTimer));
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    submit.disabled = false;
    feedback.textContent = "";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (submit.disabled) return;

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

    let game;
    try {
      game = addGame({
        title,
        description,
        genre,
        platform,
        year: year ? Number(year) : null,
        imageUrl: imageUrl || null
      });
    } catch (error) {
      feedback.textContent = error.name === "QuotaExceededError"
        ? "No se pudo guardar el juego. Liberá espacio en el navegador y volvé a intentarlo."
        : "No se pudo guardar el juego. Revisá los permisos de almacenamiento del navegador y volvé a intentarlo.";
      feedback.className = "form-feedback form-feedback-error";
      return;
    }

    submit.disabled = true;
    feedback.textContent = "¡Juego subido con éxito! Redirigiendo...";
    feedback.className = "form-feedback form-feedback-success";

    redirectTimer = setTimeout(() => {
      window.location.href = "detalle.html?id=" + encodeURIComponent(game.id);
    }, 900);
  });
});

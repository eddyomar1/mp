const STORAGE_KEY = "gamehub_games";

const GENRES = ["Acción", "Aventura", "RPG", "Estrategia", "Deportes", "Terror", "Indie", "Otro"];
const PLATFORMS = ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Móvil", "Multiplataforma"];

const SEED_GAMES = [
  {
    id: "seed-1",
    title: "Nebula Drift",
    genre: "Indie",
    platform: "PC",
    year: 2023,
    imageUrl: "https://picsum.photos/seed/nebula-drift/480/270",
    description: "Roguelike espacial donde cada partida cambia el mapa de la galaxia. Explorá, mejorá tu nave y enfrentate a jefes procedurales.",
    addedAt: "2023-08-01T00:00:00.000Z"
  },
  {
    id: "seed-2",
    title: "Reino de Cenizas",
    genre: "RPG",
    platform: "Multiplataforma",
    year: 2022,
    imageUrl: "https://picsum.photos/seed/reino-cenizas/480/270",
    description: "Un RPG táctico por turnos ambientado en un reino devastado por la guerra. Reclutá aliados y tomá decisiones que cambian el final.",
    addedAt: "2022-11-15T00:00:00.000Z"
  },
  {
    id: "seed-3",
    title: "Turbo Rivals",
    genre: "Deportes",
    platform: "PlayStation",
    year: 2024,
    imageUrl: "https://picsum.photos/seed/turbo-rivals/480/270",
    description: "Carreras arcade a toda velocidad con modo carrera, multijugador local y circuitos urbanos llenos de atajos.",
    addedAt: "2024-02-10T00:00:00.000Z"
  },
  {
    id: "seed-4",
    title: "Sombras del Faro",
    genre: "Terror",
    platform: "PC",
    year: 2021,
    imageUrl: "https://picsum.photos/seed/sombras-faro/480/270",
    description: "Terror psicológico en primera persona. Investigá un faro abandonado sin más herramientas que una linterna y tu ingenio.",
    addedAt: "2021-10-30T00:00:00.000Z"
  }
];

function getGames() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function saveGames(games) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
}

function ensureSeeded() {
  if (getGames() === null) {
    saveGames(SEED_GAMES);
  }
}

function listGames() {
  ensureSeeded();
  return getGames() || [];
}

function getGameById(id) {
  return listGames().find((g) => g.id === id) || null;
}

function addGame(game) {
  const games = listGames();
  const newGame = {
    id: "g-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
    addedAt: new Date().toISOString(),
    ...game
  };
  games.unshift(newGame);
  saveGames(games);
  return newGame;
}

function deleteGame(id) {
  saveGames(listGames().filter((g) => g.id !== id));
}

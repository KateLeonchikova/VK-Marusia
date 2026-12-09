const RECENT_MOVIES_KEY = "recentMovies";
const RECENT_LIMIT = 10;

export function readRecentMovies(): number[] {
  const raw = localStorage.getItem(RECENT_MOVIES_KEY);
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((id): id is number => typeof id === "number");
  } catch {
    return [];
  }
}

export function rememberMovie(id: number) {
  const next = [id, ...readRecentMovies().filter((item) => item !== id)].slice(
    0,
    RECENT_LIMIT
  );

  localStorage.setItem(RECENT_MOVIES_KEY, JSON.stringify(next));
}

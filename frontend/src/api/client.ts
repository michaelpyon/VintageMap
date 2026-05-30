const BASE = import.meta.env.VITE_API_URL || "/api";

// Human-readable error for API failures. 404 means the backend is not
// reachable at this deployment (frontend-only deploy with no Flask backend).
function apiError(label: string, status: number, statusText: string): Error {
  if (status === 404) {
    return new Error(
      "The VintageMap backend is not available at this URL. " +
      "The app requires its Flask API to serve wine data. " +
      "Try the Railway-hosted version or run locally."
    );
  }
  return new Error(`${label}: ${status} ${statusText}`);
}

export async function fetchRegionsGeoJSON(year: number, signal?: AbortSignal) {
  const res = await fetch(`${BASE}/regions/${year}`, { signal, cache: "no-store" });
  if (!res.ok) throw apiError("Regions data unavailable", res.status, res.statusText);
  return res.json();
}

export async function fetchRecommendation(
  year: number,
  significance: string,
  signal?: AbortSignal
) {
  const res = await fetch(
    `${BASE}/recommend?year=${year}&significance=${significance}`,
    { signal, cache: "no-store" }
  );
  if (!res.ok) throw apiError("Recommendation unavailable", res.status, res.statusText);
  return res.json();
}

export async function fetchYearReport(year: number, signal?: AbortSignal) {
  const res = await fetch(`${BASE}/vintage/${year}/report`, { signal, cache: "no-store" });
  if (!res.ok) throw apiError("Vintage report unavailable", res.status, res.statusText);
  return res.json();
}

import type { HarvestReport, RecommendationResponse } from "../types";

const BASE = import.meta.env.VITE_API_URL || "/api";

interface StaticYearPayload {
  year: number;
  regions: GeoJSON.FeatureCollection;
  report: HarvestReport;
  recommendations: Record<string, RecommendationResponse>;
}

const staticYearCache = new Map<number, Promise<StaticYearPayload>>();

function abortIfNeeded(signal?: AbortSignal) {
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
}

function fetchStaticYear(year: number): Promise<StaticYearPayload> {
  const cached = staticYearCache.get(year);
  if (cached) return cached;

  const request = fetch(`/data/years/${year}.json`, { cache: "force-cache" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Vintage data unavailable: ${response.status} ${response.statusText}`);
      }
      return response.json() as Promise<StaticYearPayload>;
    })
    .catch((error) => {
      staticYearCache.delete(year);
      throw error;
    });
  staticYearCache.set(year, request);
  return request;
}

async function requestWithFallback<T>(
  url: string,
  label: string,
  year: number,
  select: (payload: StaticYearPayload) => T,
  signal?: AbortSignal,
): Promise<T> {
  abortIfNeeded(signal);
  try {
    const response = await fetch(url, { signal, cache: "no-store" });
    if (!response.ok) throw apiError(label, response.status, response.statusText);
    return await response.json() as T;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    const payload = await fetchStaticYear(year);
    abortIfNeeded(signal);
    return select(payload);
  }
}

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
  return requestWithFallback(
    `${BASE}/regions/${year}`,
    "Regions data unavailable",
    year,
    (payload) => payload.regions,
    signal,
  );
}

export async function fetchRecommendation(
  year: number,
  significance: string,
  signal?: AbortSignal
) {
  return requestWithFallback(
    `${BASE}/recommend?year=${year}&significance=${significance}`,
    "Recommendation unavailable",
    year,
    (payload) => payload.recommendations[significance] ?? payload.recommendations.other,
    signal,
  );
}

export async function fetchYearReport(year: number, signal?: AbortSignal) {
  return requestWithFallback(
    `${BASE}/vintage/${year}/report`,
    "Vintage report unavailable",
    year,
    (payload) => payload.report,
    signal,
  );
}

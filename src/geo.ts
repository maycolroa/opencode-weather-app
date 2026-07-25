import type { GeocodingResponse, City } from "./types.ts";

export async function searchCity(
  name: string
): Promise<City | null> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=es&format=json`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = (await res.json()) as GeocodingResponse;
    const result = data.results?.[0];
    if (!result) return null;

    return {
      id: result.id.toString(),
      name: result.name,
      country: result.country,
      latitude: result.latitude,
      longitude: result.longitude,
    };
  } catch {
    return null;
  }
}

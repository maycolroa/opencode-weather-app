import type { GeocodingResponse, City } from "../types/index.ts";
import { GEOCODING_API_URL } from "../utils/constants.ts";

export async function searchCities(
  name: string
): Promise<City[]> {
  const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(name)}&count=5&language=es&format=json`;

  try {
    const res = await fetch(url);
    if (!res.ok) return [];

    const data = (await res.json()) as GeocodingResponse;
    return (data.results ?? []).map((r) => ({
      id: r.id.toString(),
      name: r.name,
      country: r.country,
      latitude: r.latitude,
      longitude: r.longitude,
    }));
  } catch {
    return [];
  }
}

import type { ForecastResponse, City } from "./types.ts";

export async function fetchWeather(
  city: City,
  unit: "celsius" | "fahrenheit"
): Promise<{ temperature: number; unitLabel: string } | null> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m&temperature_unit=${unit}`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = (await res.json()) as ForecastResponse;
    return {
      temperature: data.current.temperature_2m,
      unitLabel: data.current_units.temperature_2m,
    };
  } catch {
    return null;
  }
}

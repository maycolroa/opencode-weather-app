import type { ForecastResponse, City, WeatherResult } from "../types/index.ts";
import { FORECAST_API_URL } from "../utils/constants.ts";

export async function fetchWeather(
  city: City,
  unit: "celsius" | "fahrenheit"
): Promise<WeatherResult | null> {
  const url = `${FORECAST_API_URL}?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m&temperature_unit=${unit}`;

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

import type { ActionContext } from "./types.ts";
import { fetchWeather } from "../api/weather.ts";
import { showWeatherResult, withSpinner } from "../presentation/output.ts";
import { c, green, red } from "../utils/colors.ts";

export function handleAllCities(ctx: ActionContext): () => Promise<void> {
  return async () => {
    const unit = ctx.getUnit();
    const cities = ctx.getAllCities();

    if (cities.length === 0) {
      console.log(c("No hay ciudades registradas. Usa la opcion 3 para agregar una.", red));
      return;
    }

    for (const city of cities) {
      const weather = await withSpinner(`${city.name}...`, () => fetchWeather(city, unit));
      if (!weather) {
        console.log(c(`No se pudo obtener el clima para ${city.name}.`, red));
        continue;
      }
      showWeatherResult(city, weather.temperature, weather.unitLabel);
    }
    console.log(c("OK", green));
  };
}

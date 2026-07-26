import type { ActionContext } from "./types.ts";
import { fetchWeather } from "../api/weather.ts";
import { showWeatherResult } from "../presentation/output.ts";
import { withSpinner } from "../presentation/output.ts";
import { c, green, red } from "../utils/colors.ts";

export function handleDefaultCity(ctx: ActionContext): () => Promise<void> {
  return async () => {
    const unit = ctx.getUnit();
    const city = ctx.getDefaultCity();

    if (!city) {
      console.log(c("No hay ciudad default configurada. Usa la opcion 5 para establecerla.", red));
      return;
    }

    const weather = await withSpinner("Obteniendo clima...", () => fetchWeather(city, unit));
    if (!weather) {
      console.log(c(`No se pudo obtener el clima para ${city.name}.`, red));
      return;
    }

    showWeatherResult(city, weather.temperature, weather.unitLabel);
    console.log(c("OK", green));
  };
}

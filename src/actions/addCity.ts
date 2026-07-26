import type { ActionContext } from "./types.ts";
import { searchCities } from "../api/geocoding.ts";
import { fetchWeather } from "../api/weather.ts";
import { showWeatherResult, withSpinner } from "../presentation/output.ts";
import { confirm, selectFromList } from "../presentation/input.ts";
import { c, green, red } from "../utils/colors.ts";

export function handleSearchCity(ctx: ActionContext): () => Promise<void> {
  return async () => {
    const name = await prompt("Ingresa el nombre de la ciudad: ");
    if (!name || name.trim() === "") {
      console.log(c("Nombre de ciudad no valido.", red));
      return;
    }

    const cities = await withSpinner("Buscando ciudades...", () => searchCities(name.trim()));
    if (cities.length === 0) {
      console.log(c(`No se encontro la ciudad "${name}".`, red));
      return;
    }

    const city = await selectFromList(
      cities,
      (c) => `${c.name}, ${c.country}`,
      "Se encontraron varias ciudades:"
    );
    if (!city) return;

    console.log(`Ciudad seleccionada: ${city.name}, ${city.country}`);
    const shouldAdd = await confirm("Deseas agregar esta ciudad?");
    if (shouldAdd) {
      ctx.addCity(city);
      console.log(c(`${city.name} agregada correctamente.`, green));

      const unit = ctx.getUnit();
      const weather = await withSpinner("Obteniendo clima...", () => fetchWeather(city, unit));
      if (weather) {
        showWeatherResult(city, weather.temperature, weather.unitLabel);
      }
    }
  };
}

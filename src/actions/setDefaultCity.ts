import type { ActionContext } from "./types.ts";
import { selectFromList } from "../presentation/input.ts";
import { c, green, red } from "../utils/colors.ts";

export function handleSetDefault(ctx: ActionContext): () => Promise<void> {
  return async () => {
    const cities = ctx.getAllCities();

    if (cities.length === 0) {
      console.log(c("No hay ciudades registradas. Usa la opcion 3 para agregar una.", red));
      return;
    }

    const city = await selectFromList(
      cities,
      (c) => `${c.name}, ${c.country}`,
      "Ciudades registradas:"
    );
    if (!city) return;

    ctx.setDefaultCity(city.id);
    console.log(c(`${city.name} establecida como ciudad default.`, green));
  };
}

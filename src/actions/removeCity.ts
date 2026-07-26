import type { ActionContext } from "./types.ts";
import { confirm, selectFromList } from "../presentation/input.ts";
import { c, green, red } from "../utils/colors.ts";

export function handleRemoveCity(ctx: ActionContext): () => Promise<void> {
  return async () => {
    const cities = ctx.getAllCities();

    if (cities.length === 0) {
      console.log(c("No hay ciudades para eliminar.", red));
      return;
    }

    const city = await selectFromList(
      cities,
      (c) => `${c.name}, ${c.country}`,
      "Ciudades registradas:"
    );
    if (!city) return;

    const shouldRemove = await confirm(`Eliminar "${city.name}"?`);
    if (shouldRemove) {
      ctx.removeCity(city.id);
      console.log(c(`${city.name} eliminada correctamente.`, green));
    }
  };
}

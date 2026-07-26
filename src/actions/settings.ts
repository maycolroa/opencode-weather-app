import type { ActionContext } from "./types.ts";
import { unitLabel } from "../utils/format.ts";
import { c, green, red } from "../utils/colors.ts";

export function handleSettings(ctx: ActionContext): () => Promise<void> {
  return async () => {
    const current = ctx.getUnit();
    console.log(`Unidad actual: ${unitLabel(current)}`);
    const choice = await prompt("Selecciona unidad (1=°C, 2=°F): ");

    if (choice === "1") {
      ctx.setUnit("celsius");
      console.log(c("Unidad cambiada a °C.", green));
    } else if (choice === "2") {
      ctx.setUnit("fahrenheit");
      console.log(c("Unidad cambiada a °F.", green));
    } else {
      console.log(c("Seleccion no valida.", red));
    }
  };
}

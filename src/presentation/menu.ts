import type { MenuOption } from "../types/index.ts";
import { c, cyan, bold } from "../utils/colors.ts";
import { BORDER } from "../utils/constants.ts";
import { unitLabel } from "../utils/format.ts";

export function showBanner(): void {
  console.log(c(BORDER, cyan));
  console.log(c("         WEATHER CLI", bold));
  console.log(c(BORDER, cyan));
}

export function showMenu(cityCount: number, unit: "celsius" | "fahrenheit"): void {
  const unitLbl = unitLabel(unit);
  console.log(c(BORDER, cyan));
  console.log(c("         WEATHER CLI", bold));
  console.log(c(BORDER, cyan));
  console.log("  1. Clima de ciudad default");
  console.log(`  2. Clima de todas las ciudades (${cityCount})`);
  console.log("  3. Buscar y agregar ciudad");
  console.log("  4. Eliminar ciudad");
  console.log("  5. Establecer ciudad default");
  console.log(`  8. Ajustes (${unitLbl})`);
  console.log("  9. Salir");
  console.log(c(BORDER, cyan));
}

export function buildCommands(handlers: {
  handleDefaultCity: () => Promise<void>;
  handleAllCities: () => Promise<void>;
  handleSearchCity: () => Promise<void>;
  handleRemoveCity: () => Promise<void>;
  handleSetDefault: () => Promise<void>;
  handleSettings: () => Promise<void>;
}, cityCount: number, unit: "celsius" | "fahrenheit"): MenuOption[] {
  const unitLbl = unitLabel(unit);

  return [
    { key: "1", label: "Clima de ciudad default", action: handlers.handleDefaultCity },
    { key: "2", label: `Clima de todas las ciudades (${cityCount})`, action: handlers.handleAllCities },
    { key: "3", label: "Buscar y agregar ciudad", action: handlers.handleSearchCity },
    { key: "4", label: "Eliminar ciudad", action: handlers.handleRemoveCity },
    { key: "5", label: "Establecer ciudad default", action: handlers.handleSetDefault },
    { key: "8", label: `Ajustes (${unitLbl})`, action: handlers.handleSettings },
  ];
}

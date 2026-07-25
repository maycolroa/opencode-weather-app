import type { City } from "./types.ts";

const BORDER = "════════════════════════════════════════";

export function showBanner(): void {
  console.log(BORDER);
  console.log("         WEATHER CLI");
  console.log(BORDER);
}

export function showMenu(cityCount: number, unit: "celsius" | "fahrenheit"): void {
  const unitLabel = unit === "celsius" ? "°C" : "°F";
  console.log(BORDER);
  console.log("         WEATHER CLI");
  console.log(BORDER);
  console.log("  1. Clima de ciudad default");
  console.log(`  2. Clima de todas las ciudades (${cityCount})`);
  console.log("  3. Buscar y agregar ciudad");
  console.log("  4. Eliminar ciudad");
  console.log("  5. Establecer ciudad default");
  console.log(`  8. Ajustes (${unitLabel})`);
  console.log("  9. Salir");
  console.log(BORDER);
}

export function showWeatherResult(city: City, temp: number, unitLabel: string): void {
  console.log(BORDER);
  console.log(`  Ciudad: ${city.name}, ${city.country}`);
  console.log(`  Temperatura: ${temp}${unitLabel}`);
  console.log(BORDER);
}

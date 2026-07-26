export function unitLabel(unit: "celsius" | "fahrenheit"): string {
  return unit === "celsius" ? "°C" : "°F";
}

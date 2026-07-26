import type { City } from "./City.ts";

export interface Settings {
  defaultCityId: string | null;
  cities: City[];
  unit: "celsius" | "fahrenheit";
}

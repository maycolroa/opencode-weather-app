import type { City } from "../types/index.ts";

export type ActionContext = {
  loadSettings: () => { cities: City[]; unit: "celsius" | "fahrenheit" };
  getUnit: () => "celsius" | "fahrenheit";
  getDefaultCity: () => City | null;
  getAllCities: () => City[];
  addCity: (city: City) => boolean;
  removeCity: (id: string) => boolean;
  setDefaultCity: (id: string) => boolean;
  setUnit: (unit: "celsius" | "fahrenheit") => void;
};

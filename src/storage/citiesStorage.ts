import type { City } from "../types/index.ts";
import { readSettings, writeSettings } from "./configFile.ts";

export function createCitiesStorage(configPath: string) {
  function read() {
    return readSettings(configPath);
  }

  function write(settings: ReturnType<typeof read>) {
    writeSettings(configPath, settings);
  }

  return {
    getAllCities(): City[] {
      return read().cities;
    },
    addCity(city: City): boolean {
      const settings = read();
      if (settings.cities.some((c) => c.id === city.id)) return false;
      settings.cities.push(city);
      write(settings);
      return true;
    },
    removeCity(cityId: string): boolean {
      const settings = read();
      const idx = settings.cities.findIndex((c) => c.id === cityId);
      if (idx === -1) return false;
      settings.cities.splice(idx, 1);
      if (settings.defaultCityId === cityId) settings.defaultCityId = null;
      write(settings);
      return true;
    },
    getDefaultCity(): City | null {
      const settings = read();
      if (!settings.defaultCityId) return null;
      return settings.cities.find((c) => c.id === settings.defaultCityId) ?? null;
    },
    setDefaultCity(cityId: string): boolean {
      const settings = read();
      if (!settings.cities.some((c) => c.id === cityId)) return false;
      settings.defaultCityId = cityId;
      write(settings);
      return true;
    },
  };
}

export type CitiesStorage = ReturnType<typeof createCitiesStorage>;

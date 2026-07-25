import type { Settings, City } from "./types.ts";

const CONFIG_FILE = "weather-config.json";

function defaultSettings(): Settings {
  return {
    defaultCityId: null,
    cities: [],
    unit: "celsius",
  };
}

export async function loadSettings(): Promise<Settings> {
  try {
    const file = Bun.file(CONFIG_FILE);
    const exists = await file.exists();
    if (!exists) return defaultSettings();
    const data = await file.json();
    return data as Settings;
  } catch {
    return defaultSettings();
  }
}

export async function saveSettings(settings: Settings): Promise<void> {
  await Bun.write(CONFIG_FILE, JSON.stringify(settings, null, 2));
}

export async function addCity(city: City): Promise<void> {
  const settings = await loadSettings();
  if (settings.cities.some((c) => c.id === city.id)) return;
  settings.cities.push(city);
  await saveSettings(settings);
}

export async function removeCity(cityId: string): Promise<boolean> {
  const settings = await loadSettings();
  const idx = settings.cities.findIndex((c) => c.id === cityId);
  if (idx === -1) return false;
  settings.cities.splice(idx, 1);
  if (settings.defaultCityId === cityId) settings.defaultCityId = null;
  await saveSettings(settings);
  return true;
}

export async function setDefaultCity(cityId: string): Promise<boolean> {
  const settings = await loadSettings();
  if (!settings.cities.some((c) => c.id === cityId)) return false;
  settings.defaultCityId = cityId;
  await saveSettings(settings);
  return true;
}

export async function setUnit(unit: "celsius" | "fahrenheit"): Promise<void> {
  const settings = await loadSettings();
  settings.unit = unit;
  await saveSettings(settings);
}

export async function getDefaultCity(): Promise<City | null> {
  const settings = await loadSettings();
  if (!settings.defaultCityId) return null;
  return settings.cities.find((c) => c.id === settings.defaultCityId) ?? null;
}

export async function getAllCities(): Promise<City[]> {
  const settings = await loadSettings();
  return settings.cities;
}

export async function getUnit(): Promise<"celsius" | "fahrenheit"> {
  const settings = await loadSettings();
  return settings.unit;
}

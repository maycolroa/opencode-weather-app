import type { Settings } from "../types/index.ts";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

export function defaultSettings(): Settings {
  return {
    defaultCityId: null,
    cities: [],
    unit: "celsius",
  };
}

export function readSettings(filePath: string): Settings {
  try {
    if (!existsSync(filePath)) return defaultSettings();
    const raw = readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as Settings;
  } catch {
    return defaultSettings();
  }
}

export function writeSettings(filePath: string, settings: Settings): void {
  writeFileSync(filePath, JSON.stringify(settings, null, 2), "utf-8");
}

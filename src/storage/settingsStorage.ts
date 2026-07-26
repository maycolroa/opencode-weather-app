import type { Settings } from "../types/index.ts";
import { readSettings, writeSettings } from "./configFile.ts";

export function createSettingsStorage(configPath: string) {
  function read() {
    return readSettings(configPath);
  }

  function write(settings: Settings) {
    writeSettings(configPath, settings);
  }

  return {
    loadSettings(): Settings {
      return read();
    },
    saveSettings(settings: Settings): void {
      write(settings);
    },
    getUnit(): "celsius" | "fahrenheit" {
      return read().unit;
    },
    setUnit(unit: "celsius" | "fahrenheit"): void {
      const settings = read();
      settings.unit = unit;
      write(settings);
    },
  };
}

export type SettingsStorage = ReturnType<typeof createSettingsStorage>;

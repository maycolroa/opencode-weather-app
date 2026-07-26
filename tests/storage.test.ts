import { describe, test, expect, beforeEach, afterEach } from "bun:test";
import { createCitiesStorage } from "../src/storage/citiesStorage.ts";
import { createSettingsStorage } from "../src/storage/settingsStorage.ts";
import { settingsWithCity } from "./fixtures.ts";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

let tempDir: string;
let configPath: string;

function freshCitiesStorage() {
  return createCitiesStorage(configPath);
}

function freshSettingsStorage() {
  return createSettingsStorage(configPath);
}

beforeEach(() => {
  tempDir = mkdtempSync(join(tmpdir(), "weather-test-"));
  configPath = join(tempDir, "config.json");
});

afterEach(() => {
  rmSync(tempDir, { recursive: true, force: true });
});

describe("createCitiesStorage", () => {
  test("getAllCities returns empty array when file does not exist", () => {
    const storage = freshCitiesStorage();
    expect(storage.getAllCities()).toHaveLength(0);
  });

  test("addCity persists a city", () => {
    const storage = freshCitiesStorage();
    const city = settingsWithCity.cities[0]!;
    const result = storage.addCity(city);
    expect(result).toBe(true);
    expect(storage.getAllCities()).toHaveLength(1);
    expect(storage.getAllCities()[0]!.name).toBe("Buenos Aires");
  });

  test("addCity rejects duplicate id", () => {
    const storage = freshCitiesStorage();
    const city = settingsWithCity.cities[0]!;
    storage.addCity(city);
    const dup = storage.addCity(city);
    expect(dup).toBe(false);
    expect(storage.getAllCities()).toHaveLength(1);
  });

  test("removeCity deletes by id", () => {
    const storage = freshCitiesStorage();
    const city = settingsWithCity.cities[0]!;
    storage.addCity(city);
    const removed = storage.removeCity(city.id);
    expect(removed).toBe(true);
    expect(storage.getAllCities()).toHaveLength(0);
  });

  test("removeCity returns false for unknown id", () => {
    const storage = freshCitiesStorage();
    expect(storage.removeCity("nonexistent")).toBe(false);
  });

  test("removeCity clears defaultCityId if removed city was default", () => {
    const storage = freshCitiesStorage();
    const city = settingsWithCity.cities[0]!;
    storage.addCity(city);
    storage.setDefaultCity(city.id);
    storage.removeCity(city.id);
    expect(storage.getDefaultCity()).toBeNull();
  });

  test("setDefaultCity sets", () => {
    const storage = freshCitiesStorage();
    const city = settingsWithCity.cities[0]!;
    storage.addCity(city);
    storage.setDefaultCity(city.id);
    expect(storage.getDefaultCity()!.id).toBe(city.id);
  });

  test("setDefaultCity fails for unknown city", () => {
    const storage = freshCitiesStorage();
    expect(storage.setDefaultCity("nope")).toBe(false);
  });
});

describe("createSettingsStorage", () => {
  test("getUnit returns celsius by default", () => {
    const storage = freshSettingsStorage();
    expect(storage.getUnit()).toBe("celsius");
  });

  test("setUnit persists", () => {
    const storage = freshSettingsStorage();
    storage.setUnit("fahrenheit");
    expect(storage.getUnit()).toBe("fahrenheit");
  });

  test("loadSettings returns defaults when file does not exist", () => {
    const storage = freshSettingsStorage();
    const settings = storage.loadSettings();
    expect(settings.unit).toBe("celsius");
    expect(settings.defaultCityId).toBeNull();
    expect(settings.cities).toHaveLength(0);
  });

  test("settings survive a file read cycle", () => {
    const cities = freshCitiesStorage();
    const settingsSt = freshSettingsStorage();
    const city = settingsWithCity.cities[0]!;
    cities.addCity(city);
    settingsSt.setUnit("fahrenheit");
    cities.setDefaultCity(city.id);

    const raw = readFileSync(configPath, "utf-8");
    const parsed = JSON.parse(raw);
    expect(parsed.unit).toBe("fahrenheit");
    expect(parsed.defaultCityId).toBe(city.id);
    expect(parsed.cities).toHaveLength(1);
  });
});

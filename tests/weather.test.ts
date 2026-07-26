import { describe, test, expect, beforeEach, afterEach } from "bun:test";
import { fetchWeather } from "../src/api/weather.ts";
import { forecastCelsius, forecastFahrenheit } from "./fixtures.ts";
import type { City } from "../src/types/index.ts";
import { mockFetch } from "./helpers.ts";

const city: City = {
  id: "123",
  name: "Buenos Aires",
  country: "Argentina",
  latitude: -34.6037,
  longitude: -58.3816,
};

let originalFetch: typeof globalThis.fetch;

beforeEach(() => {
  originalFetch = globalThis.fetch;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe("fetchWeather", () => {
  test("returns temperature and unit label (celsius)", async () => {
    mockFetch(forecastCelsius);
    const result = await fetchWeather(city, "celsius");
    expect(result).not.toBeNull();
    expect(result!.temperature).toBe(22.5);
    expect(result!.unitLabel).toBe("°C");
  });

  test("returns temperature and unit label (fahrenheit)", async () => {
    mockFetch(forecastFahrenheit);
    const result = await fetchWeather(city, "fahrenheit");
    expect(result).not.toBeNull();
    expect(result!.temperature).toBe(72.5);
    expect(result!.unitLabel).toBe("°F");
  });

  test("returns null on HTTP error", async () => {
    mockFetch(null, false);
    const result = await fetchWeather(city, "celsius");
    expect(result).toBeNull();
  });

  test("returns null on network error", async () => {
    globalThis.fetch = Object.assign(async () => { throw new Error("offline"); }, { preconnect: () => {} }) as typeof globalThis.fetch;
    const result = await fetchWeather(city, "celsius");
    expect(result).toBeNull();
  });

  test("sends correct coordinates in URL", async () => {
    let capturedUrl = "";
    globalThis.fetch = Object.assign(async (input: string | URL | Request) => {
      capturedUrl = typeof input === "string" ? input : input.toString();
      return new Response(JSON.stringify(forecastCelsius), { status: 200 });
    }, { preconnect: () => {} }) as typeof globalThis.fetch;
    await fetchWeather(city, "celsius");
    expect(capturedUrl).toContain("latitude=-34.6037");
    expect(capturedUrl).toContain("longitude=-58.3816");
    expect(capturedUrl).toContain("temperature_unit=celsius");
  });
});

import { describe, test, expect, beforeEach, afterEach } from "bun:test";
import { searchCities } from "../src/api/geocoding.ts";
import {
  geocodingSingleResult,
  geocodingMultipleResults,
  geocodingNoResults,
} from "./fixtures.ts";
import { mockFetch } from "./helpers.ts";

let originalFetch: typeof globalThis.fetch;

beforeEach(() => {
  originalFetch = globalThis.fetch;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe("searchCities", () => {
  test("returns cities from single result", async () => {
    mockFetch(geocodingSingleResult);
    const cities = await searchCities("Buenos Aires");
    expect(cities).toHaveLength(1);
    expect(cities[0]!.name).toBe("Buenos Aires");
    expect(cities[0]!.country).toBe("Argentina");
  });

  test("returns multiple cities", async () => {
    mockFetch(geocodingMultipleResults);
    const cities = await searchCities("Buenos Aires");
    expect(cities).toHaveLength(2);
    expect(cities[0]!.country).toBe("Argentina");
    expect(cities[1]!.country).toBe("Filipinas");
  });

  test("returns empty array when no results", async () => {
    mockFetch(geocodingNoResults);
    const cities = await searchCities("NonExistentCity123");
    expect(cities).toHaveLength(0);
  });

  test("returns empty array on HTTP error", async () => {
    mockFetch(null, false);
    const cities = await searchCities("Error");
    expect(cities).toHaveLength(0);
  });

  test("returns empty array on network error", async () => {
    globalThis.fetch = Object.assign(async () => { throw new Error("network"); }, { preconnect: () => {} }) as typeof globalThis.fetch;
    const cities = await searchCities("Anything");
    expect(cities).toHaveLength(0);
  });

  test("encodes city name in URL", async () => {
    let capturedUrl = "";
    globalThis.fetch = Object.assign(async (input: string | URL | Request) => {
      capturedUrl = typeof input === "string" ? input : input.toString();
      return new Response(JSON.stringify(geocodingNoResults), { status: 200 });
    }, { preconnect: () => {} }) as typeof globalThis.fetch;
    await searchCities("New York");
    expect(capturedUrl).toContain("name=New%20York");
    expect(capturedUrl).toContain("count=5");
  });
});

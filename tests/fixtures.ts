import type { Settings, GeocodingResponse, ForecastResponse } from "../src/types/index.ts";

export const emptySettings: Settings = {
  defaultCityId: null,
  cities: [],
  unit: "celsius",
};

export const settingsWithCity: Settings = {
  defaultCityId: "123",
  cities: [
    { id: "123", name: "Buenos Aires", country: "Argentina", latitude: -34.6037, longitude: -58.3816 },
  ],
  unit: "celsius",
};

export const settingsWithTwoCities: Settings = {
  defaultCityId: "123",
  cities: [
    { id: "123", name: "Buenos Aires", country: "Argentina", latitude: -34.6037, longitude: -58.3816 },
    { id: "456", name: "Madrid", country: "Espana", latitude: 40.4168, longitude: -3.7038 },
  ],
  unit: "fahrenheit",
};

export const geocodingSingleResult: GeocodingResponse = {
  results: [
    { id: 123, name: "Buenos Aires", country: "Argentina", latitude: -34.6037, longitude: -58.3816 },
  ],
};

export const geocodingMultipleResults: GeocodingResponse = {
  results: [
    { id: 100, name: "Buenos Aires", country: "Argentina", latitude: -34.6037, longitude: -58.3816 },
    { id: 200, name: "Buenos Aires", country: "Filipinas", latitude: 14.5995, longitude: 120.9842 },
  ],
};

export const geocodingNoResults: GeocodingResponse = {};

export const forecastCelsius: ForecastResponse = {
  current: { temperature_2m: 22.5 },
  current_units: { temperature_2m: "°C" },
};

export const forecastFahrenheit: ForecastResponse = {
  current: { temperature_2m: 72.5 },
  current_units: { temperature_2m: "°F" },
};

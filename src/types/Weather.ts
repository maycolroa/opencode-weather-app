export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface GeocodingResult {
  id: number;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface ForecastResponse {
  current: {
    temperature_2m: number;
  };
  current_units: {
    temperature_2m: string;
  };
}

export type WeatherResult = {
  temperature: number;
  unitLabel: string;
};

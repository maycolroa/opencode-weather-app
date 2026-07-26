import type { City, WeatherResult } from "../types/index.ts";
import { c, cyan, yellow, dim, reset } from "../utils/colors.ts";
import { BORDER } from "../utils/constants.ts";

export function clearLine(): void {
  process.stdout.write("\r\x1B[K");
}

export function showWeatherResult(city: City, temp: number, unitLabel: string): void {
  console.log(c(BORDER, cyan));
  console.log(`  Ciudad: ${city.name}, ${city.country}`);
  console.log(`  Temperatura: ${c(`${temp}${unitLabel}`, yellow)}`);
  console.log(c(BORDER, cyan));
}

const spinnerFrames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

export async function withSpinner<T>(message: string, fn: () => Promise<T>): Promise<T> {
  if (!process.stdout.isTTY) return fn();

  let i = 0;
  const interval = setInterval(() => {
    process.stdout.write(`\r${dim}${spinnerFrames[i % spinnerFrames.length]!} ${message}${reset}`);
    i++;
  }, 80);

  try {
    const result = await fn();
    clearInterval(interval);
    clearLine();
    return result;
  } catch (err) {
    clearInterval(interval);
    clearLine();
    throw err;
  }
}

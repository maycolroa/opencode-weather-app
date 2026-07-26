import { join } from "node:path";
import { mkdirSync } from "node:fs";
import { CONFIG_DIR_NAME } from "./constants.ts";

function homeDir(): string {
  if (process.platform === "win32") {
    return process.env["APPDATA"] ?? join(process.env["USERPROFILE"] ?? "", "AppData", "Roaming");
  }
  return process.env["XDG_CONFIG_HOME"] ?? join(process.env["HOME"] ?? "", ".config");
}

export function getConfigDir(): string {
  const dir = join(homeDir(), CONFIG_DIR_NAME);
  mkdirSync(dir, { recursive: true });
  return dir;
}

export function getConfigPath(): string {
  return join(getConfigDir(), "weather-config.json");
}

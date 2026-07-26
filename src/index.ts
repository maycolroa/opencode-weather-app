import { createCitiesStorage } from "./storage/citiesStorage.ts";
import { createSettingsStorage } from "./storage/settingsStorage.ts";
import { getConfigPath } from "./utils/paths.ts";
import { showMenu, buildCommands } from "./presentation/menu.ts";
import { pressEnterToContinue } from "./presentation/input.ts";
import { handleDefaultCity } from "./actions/getWeather.ts";
import { handleAllCities } from "./actions/listCities.ts";
import { handleSearchCity } from "./actions/addCity.ts";
import { handleRemoveCity } from "./actions/removeCity.ts";
import { handleSetDefault } from "./actions/setDefaultCity.ts";
import { handleSettings } from "./actions/settings.ts";
import { c, red } from "./utils/colors.ts";
import type { ActionContext } from "./actions/types.ts";

const configPath = getConfigPath();
const cities = createCitiesStorage(configPath);
const settings = createSettingsStorage(configPath);

const ctx: ActionContext = {
  loadSettings: settings.loadSettings,
  getUnit: settings.getUnit,
  getDefaultCity: cities.getDefaultCity,
  getAllCities: cities.getAllCities,
  addCity: cities.addCity,
  removeCity: cities.removeCity,
  setDefaultCity: cities.setDefaultCity,
  setUnit: settings.setUnit,
};

async function main(): Promise<void> {
  let running = true;

  while (running) {
    const currentSettings = settings.loadSettings();
    const commands = buildCommands(
      {
        handleDefaultCity: handleDefaultCity(ctx),
        handleAllCities: handleAllCities(ctx),
        handleSearchCity: handleSearchCity(ctx),
        handleRemoveCity: handleRemoveCity(ctx),
        handleSetDefault: handleSetDefault(ctx),
        handleSettings: handleSettings(ctx),
      },
      currentSettings.cities.length,
      currentSettings.unit
    );
    showMenu(currentSettings.cities.length, currentSettings.unit);

    const option = await prompt("  Selecciona una opcion: ");

    if (option === "9") {
      running = false;
      console.log("Hasta luego!");
      continue;
    }

    const command = commands.find((cmd) => cmd.key === option);
    if (command) {
      await command.action();
    } else {
      console.log(c("Opcion no valida.", red));
    }

    if (running) {
      pressEnterToContinue();
      console.clear();
    }
  }
}

main();

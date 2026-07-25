import { showMenu, showWeatherResult } from "./src/menu.ts";
import {
  loadSettings,
  saveSettings,
  addCity,
  removeCity,
  setDefaultCity,
  setUnit,
  getDefaultCity,
  getAllCities,
  getUnit,
} from "./src/storage.ts";
import { searchCity } from "./src/geo.ts";
import { fetchWeather } from "./src/weather.ts";
import { pressEnterToContinue, confirm } from "./src/ui.ts";

async function handleDefaultCity(): Promise<void> {
  const unit = await getUnit();
  const city = await getDefaultCity();

  if (!city) {
    console.log("No hay ciudad default configurada. Usa la opcion 5 para establecerla.");
    return;
  }

  const weather = await fetchWeather(city, unit);
  if (!weather) {
    console.log(`No se pudo obtener el clima para ${city.name}.`);
    return;
  }

  showWeatherResult(city, weather.temperature, weather.unitLabel);
}

async function handleAllCities(): Promise<void> {
  const unit = await getUnit();
  const cities = await getAllCities();

  if (cities.length === 0) {
    console.log("No hay ciudades registradas. Usa la opcion 3 para agregar una.");
    return;
  }

  for (const city of cities) {
    const weather = await fetchWeather(city, unit);
    if (!weather) {
      console.log(`No se pudo obtener el clima para ${city.name}.`);
      continue;
    }
    showWeatherResult(city, weather.temperature, weather.unitLabel);
  }
}

async function handleSearchCity(): Promise<void> {
  const name = await prompt("Ingresa el nombre de la ciudad: ");
  if (!name || name.trim() === "") {
    console.log("Nombre de ciudad no valido.");
    return;
  }

  const city = await searchCity(name.trim());
  if (!city) {
    console.log(`No se encontro la ciudad "${name}".`);
    return;
  }

  console.log(`Ciudad encontrada: ${city.name}, ${city.country}`);
  const shouldAdd = await confirm("Deseas agregar esta ciudad?");
  if (shouldAdd) {
    await addCity(city);
    console.log(`${city.name} agregada correctamente.`);

    const unit = await getUnit();
    const weather = await fetchWeather(city, unit);
    if (weather) {
      showWeatherResult(city, weather.temperature, weather.unitLabel);
    }
  }
}

async function handleRemoveCity(): Promise<void> {
  const cities = await getAllCities();

  if (cities.length === 0) {
    console.log("No hay ciudades para eliminar.");
    return;
  }

  console.log("Ciudades registradas:");
  cities.forEach((city, idx) => {
    console.log(`  ${idx + 1}. ${city.name}, ${city.country}`);
  });

  const input = await prompt("Selecciona el numero de la ciudad a eliminar: ");
  const index = input ? parseInt(input, 10) - 1 : -1;

  if (isNaN(index) || index < 0 || index >= cities.length) {
    console.log("Seleccion no valida.");
    return;
  }

  const city = cities[index];
  if (!city) return;

  const shouldRemove = await confirm(`Eliminar "${city.name}"?`);
  if (shouldRemove) {
    await removeCity(city.id);
    console.log(`${city.name} eliminada correctamente.`);
  }
}

async function handleSetDefault(): Promise<void> {
  const cities = await getAllCities();

  if (cities.length === 0) {
    console.log("No hay ciudades registradas. Usa la opcion 3 para agregar una.");
    return;
  }

  console.log("Ciudades registradas:");
  cities.forEach((city, idx) => {
    console.log(`  ${idx + 1}. ${city.name}, ${city.country}`);
  });

  const input = await prompt("Selecciona el numero de la ciudad default: ");
  const index = input ? parseInt(input, 10) - 1 : -1;

  if (isNaN(index) || index < 0 || index >= cities.length) {
    console.log("Seleccion no valida.");
    return;
  }

  const city = cities[index];
  if (!city) return;

  await setDefaultCity(city.id);
  console.log(`${city.name} establecida como ciudad default.`);
}

async function handleSettings(): Promise<void> {
  const current = await getUnit();
  console.log(`Unidad actual: ${current === "celsius" ? "°C" : "°F"}`);
  const choice = await prompt("Selecciona unidad (1=°C, 2=°F): ");

  if (choice === "1") {
    await setUnit("celsius");
    console.log("Unidad cambiada a °C.");
  } else if (choice === "2") {
    await setUnit("fahrenheit");
    console.log("Unidad cambiada a °F.");
  } else {
    console.log("Seleccion no valida.");
  }
}

async function main(): Promise<void> {
  let running = true;

  while (running) {
    const settings = await loadSettings();
    showMenu(settings.cities.length, settings.unit);

    const option = await prompt("  Selecciona una opcion: ");

    switch (option) {
      case "1":
        await handleDefaultCity();
        break;
      case "2":
        await handleAllCities();
        break;
      case "3":
        await handleSearchCity();
        break;
      case "4":
        await handleRemoveCity();
        break;
      case "5":
        await handleSetDefault();
        break;
      case "8":
        await handleSettings();
        break;
      case "9":
        running = false;
        console.log("Hasta luego!");
        break;
      default:
        console.log("Opcion no valida.");
    }

    if (running) {
      pressEnterToContinue();
      console.clear();
    }
  }
}

main();

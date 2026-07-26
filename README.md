# Weather CLI

Aplicación de línea de comandos para consultar el clima de ciudades en tiempo real. Construida con **Bun + TypeScript**, consume la API de [OpenMeteo](https://open-meteo.com/) sin necesidad de API key. Se compila a un binario ejecutable standalone.

**Autor:** [maycolroa](https://github.com/maycolroa)

---

## Características

- Consulta del clima actual de una ciudad por defecto o de todas las registradas
- Búsqueda y agregado de ciudades con soporte para nombres ambiguos
- Eliminación y establecimiento de ciudad por defecto
- Configuración de unidades (°C / °F)
- Persistencia local de datos en formato JSON
- Colores ANSI con soporte para `NO_COLOR` y detección automática de TTY
- Spinner animado durante llamadas a la API
- Binario standalone compilado con Bun

---

## Stack tecnológico

| Componente | Tecnología |
|---|---|
| Runtime | Bun |
| Lenguaje | TypeScript (ESM, strict mode) |
| API de geocoding | OpenMeteo Geocoding API |
| API de clima | OpenMeteo Forecast API |
| Testing | Bun test runner |
| Build | Bun compiler (`--compile`) |

---

## Estructura del proyecto

```
src/
├── actions/                  # Acciones del usuario
│   ├── getWeather.ts         # Clima de la ciudad por defecto
│   ├── listCities.ts         # Clima de todas las ciudades registradas
│   ├── addCity.ts            # Búsqueda y agregado de ciudades
│   ├── removeCity.ts         # Eliminación de ciudades
│   ├── setDefaultCity.ts     # Establecer ciudad por defecto
│   ├── settings.ts           # Configuración de unidades
│   └── types.ts              # ActionContext (inyección de dependencias)
├── presentation/             # Interfaz de consola
│   ├── menu.ts               # Renderizado del menú y registro de comandos
│   ├── output.ts             # Mensajes al usuario, spinner, resultados
│   └── input.ts              # Captura de entrada (prompt, confirm, select)
├── storage/                  # Persistencia de datos
│   ├── configFile.ts         # Lectura/escritura del archivo JSON
│   ├── citiesStorage.ts      # CRUD de ciudades y ciudad por defecto
│   └── settingsStorage.ts    # Configuración y preferencias
├── types/                    # Tipos TypeScript globales
│   ├── City.ts               # Interfaz City
│   ├── Weather.ts            # Tipos de respuestas de API
│   ├── Settings.ts           # Interfaz Settings
│   ├── MenuOption.ts         # Tipo para opciones del menú
│   └── index.ts              # Re-exportaciones (barrel)
├── api/                      # Integración con APIs externas
│   ├── geocoding.ts          # Búsqueda de ciudades
│   └── weather.ts            # Consulta de pronóstico
├── utils/                    # Helpers reutilizables
│   ├── colors.ts             # Utilidades de color ANSI
│   ├── constants.ts          # Constantes (URLs, bordes, nombre de config)
│   ├── format.ts             # Formateadores (unidades de temperatura)
│   └── paths.ts              # Resolución de rutas de configuración
└── index.ts                  # Punto de entrada, bucle principal del menú

tests/
├── fixtures.ts               # Datos de prueba reutilizables
├── helpers.ts                # Helper compartido (mockFetch)
├── geo.test.ts               # Tests de geocoding
├── weather.test.ts           # Tests de pronóstico
└── storage.test.ts           # Tests de persistencia
```

---

## Inicio rápido

### Requisitos

- [Bun](https://bun.sh/) v1.0 o superior

### Instalación

```bash
bun install
```

### Ejecutar la aplicación

```bash
bun start
```

### Modo desarrollo (watch)

```bash
bun run dev
```

### Compilar binario standalone

```bash
bun run build
```

Genera un ejecutable llamado `weather` (o `weather.exe` en Windows) en la raíz del proyecto.

---

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `bun start` | Ejecutar la aplicación |
| `bun run dev` | Ejecutar en modo watch |
| `bun run build` | Compilar binario standalone |
| `bun test` | Ejecutar suite de tests |
| `bunx tsc --noEmit` | Verificación de tipos |

---

## Menú de la aplicación

```
════════════════════════════════════════
         WEATHER CLI
════════════════════════════════════════
  1. Clima de ciudad default
  2. Clima de todas las ciudades (3)
  3. Buscar y agregar ciudad
  4. Eliminar ciudad
  5. Establecer ciudad default
  8. Ajustes (°C)
  9. Salir
════════════════════════════════════════
  Selecciona una opcion:
```

| Opción | Descripción |
|---|---|
| `1` | Muestra el clima de la ciudad configurada como default |
| `2` | Lista todas las ciudades registradas con su temperatura actual |
| `3` | Busca ciudades por nombre y permite agregarlas a la lista |
| `4` | Elimina una ciudad de la lista registrada |
| `5` | Establece una ciudad como default para consultas rápidas |
| `8` | Cambia entre Celsius y Fahrenheit |
| `9` | Cierra la aplicación |

---

## Testing

La suite de tests cubre las capas de API y persistencia con **23 tests** y **42 assertions**.

### Ejecutar

```bash
bun test
```

### Archivos de test

| Archivo | Tests | Descripción |
|---|---|---|
| `geo.test.ts` | 6 | Función `searchCities` — geocoding, manejo de errores, encoding de URL |
| `weather.test.ts` | 5 | Función `fetchWeather` — celsius, fahrenheit, errores HTTP/red, coordenadas |
| `storage.test.ts` | 12 | `createCitiesStorage` y `createSettingsStorage` — CRUD, duplicados, defaults, persistencia a disco |

### Estrategia de testing

- **APIs externas**: Se mockingea `globalThis.fetch` por test (save/restore pattern) para simular respuestas exitosas y errores sin tocar la red real.
- **Persistencia**: Se crea un directorio temporal real por test con `mkdtempSync` y se elimina con `rmSync` en `afterEach`, verificando escritura y lectura de disco end-to-end.
- **Fixtures**: Datos de prueba centralizados en `tests/fixtures.ts` para reutilización.
- **Helpers**: `tests/helpers.ts` exporta `mockFetch(body, ok)` usado por geo y weather tests.

---

## Configuración

La configuración se almacena automáticamente en un archivo JSON:

| Sistema operativo | Ruta |
|---|---|
| Linux / macOS | `~/.config/weather-cli/weather-config.json` |
| Windows | `%APPDATA%/weather-cli/weather-config.json` |

### Estructura del archivo

```json
{
  "defaultCityId": "3688689",
  "cities": [
    {
      "id": "3688689",
      "name": "Bogota",
      "country": "Colombia",
      "latitude": 4.711,
      "longitude": -74.0721
    }
  ],
  "unit": "celsius"
}
```

---

## API

La aplicación consume dos endpoints de [OpenMeteo](https://open-meteo.com/), ambos gratuitos y sin autenticación.

### Geocoding

```
GET https://geocoding-api.open-meteo.com/v1/search
```

| Parámetro | Tipo | Descripción |
|---|---|---|
| `name` | string | Nombre de la ciudad a buscar |
| `count` | number | Cantidad máxima de resultados (default: 5) |
| `language` | string | Idioma de los resultados (`es`) |
| `format` | string | Formato de respuesta (`json`) |

### Forecast

```
GET https://api.open-meteo.com/v1/forecast
```

| Parámetro | Tipo | Descripción |
|---|---|---|
| `latitude` | number | Latitud de la ciudad |
| `longitude` | number | Longitud de la ciudad |
| `current` | string | Variable a consultar (`temperature_2m`) |
| `temperature_unit` | string | Unidad de temperatura (`celsius` / `fahrenheit`) |

---

## Arquitectura

El proyecto sigue un patrón de **arquitectura por capas** con **inyección de dependencias**:

- **Actions**: Cada acción del menú es una función factory que recibe un `ActionContext` con acceso a storage. Facilita testing y desacoplamiento.
- **Presentation**: Capa de UI pura — renderizado de menú, entrada/salida de datos, sin lógica de negocio.
- **Storage**: Fábricas de persistencia (`createCitiesStorage`, `createSettingsStorage`) que comparten un helper de I/O de archivo.
- **API**: Clientes HTTP puros para geocoding y pronóstico.
- **Types**: Contratos TypeScript compartidos entre capas.
- **Utils**: Helpers reutilizables sin dependencias de negocio.

### Convenciones

- Imports locales usan extensión `.ts` (`allowImportingTsExtensions`)
- Imports de solo tipo usan `import type` (`verbatimModuleSyntax`)
- TypeScript en modo estricto con `noUncheckedIndexedAccess`
- Configuración por defecto en `src/utils/constants.ts`

---

## Licencia

Proyecto privado.

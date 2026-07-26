# AGENTS.md

## Commands

- Run app: `bun run src/index.ts`
- Typecheck: `bunx tsc --noEmit`
- Run tests: `bun test`
- Build standalone executable: `bun build --compile src/index.ts --outfile weather`
- Install deps: `bun install`

## Stack

- Bun + TypeScript (ESM). Entry: `src/index.ts`.
- Data source: OpenMeteo (geocoding + forecast APIs). No API key needed.
- CLI menu UI in Spanish.
- Tests use Bun's built-in test runner (`tests/` directory).

## Project Structure

- `src/actions/` — user actions (getWeather, listCities, addCity, removeCity, setDefaultCity, settings)
- `src/actions/types.ts` — `ActionContext` interface (dependency injection for actions)
- `src/presentation/` — CLI interaction (menu, output, input)
- `src/storage/` — local data persistence (citiesStorage, settingsStorage, configFile)
- `src/types/` — TypeScript interfaces and types (City, Weather, Settings, MenuOption)
- `src/api/` — external API integration (geocoding, weather)
- `src/utils/` — reusable helpers (colors, paths, format, constants)
- `src/index.ts` — entry point, menu loop using action registry
- `tests/` — test files, fixtures, and shared helpers

## Conventions

- Imports between local TS files must use the `.ts` extension (`allowImportingTsExtensions`, `verbatimModuleSyntax`).
- `tsconfig` has `noEmit: true`; do not expect `tsc` to emit. Use Bun to run/build.
- Strict mode with `noUncheckedIndexedAccess`: index access returns `T | undefined` — always narrow or assert.
- Config is stored in the user's home directory (`~/.config/weather-cli/` or `%APPDATA%/weather-cli/`).
- To add a new command: create handler in `src/actions/`, register in `src/presentation/menu.ts`.

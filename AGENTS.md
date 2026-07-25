# AGENTS.md

## Commands

No `package.json` scripts exist; run Bun directly.

- Run app: `bun run index.ts`
- Typecheck: `bunx tsc --noEmit`
- Build standalone executable: `bun build --compile index.ts --outfile weather`
- Install deps: `bun install`

No test, lint, or formatter is configured.

## Stack

- Bun + TypeScript (ESM). Entry: `index.ts`.
- Data source: OpenMeteo (geocoding + forecast APIs). No API key needed.
- README and CLI menu UI are in Spanish.

## Conventions

- Imports between local TS files must use the `.ts` extension (`allowImportingTsExtensions`, `verbatimModuleSyntax`).
- `tsconfig` has `noEmit: true`; do not expect `tsc` to emit. Use Bun to run/build.
- Strict mode with `noUncheckedIndexedAccess`: index access returns `T | undefined` — always narrow or assert.
- The project’s stated goal is a weather CLI that reads a city and ships as a compiled binary (see README).
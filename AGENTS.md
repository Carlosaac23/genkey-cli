# Repository Guidelines

## Project Structure & Module Organization

`index.ts` dispatches commands for the `gen` and `genkey-cli` binaries.
`commands/` handles CLI flags, output, and clipboard behavior. Put UUID and
secret-key generation in `lib/` and shared CLI utilities in `helpers/`.
`scripts/generate-version.mjs` generates `helpers/version.generated.ts` from
`package.json` before compilation. Edit the package version at its source and
treat `dist/` as build output. User-facing examples live in `README.md`, and
release history lives in `CHANGELOG.md`.

## Build, Test, and Development Commands

Use Node.js 26 for local development. The CLI imports `randomUUIDv7` from
`node:crypto`.

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run build` regenerates version metadata and compiles TypeScript into `dist/`.
- `npm start -- --help` runs the compiled CLI after a build.
- `npm run lint` runs Oxlint. `npm run fmt -- --check` checks formatting with
  Oxfmt, and `npm run fmt` applies it.

## Coding Style & Naming Conventions

Use strict TypeScript, two-space indentation, single quotes, and camelCase
for functions and module names, as in `commands/generateSecretKey.ts`. Keep
`.js` extensions on relative ESM imports so they resolve after compilation.
Follow `.oxfmtrc.json` for import order and formatting.

## Testing Guidelines

The repository has no automated test suite or coverage threshold. After
building, smoke-test the affected commands with `--no-copy` to avoid clipboard
side effects:

- `npm start -- uuidv7 --raw --no-copy` should print a UUID with version digit `7`.
- `npm start -- secret_key --length 32 --json --no-copy` should print JSON whose
  `value` has 32 characters. Try `--length 7` and check for a nonzero exit status.

## Commit & Pull Request Guidelines

Use short Conventional Commit subjects with an optional scope, such as
`feat: add --no-copy flag` or `refactor(uuid): use native UUID generation`.
In pull requests, summarize user-visible changes, link related issues when
available, and list the checks you ran. Include terminal output for changes to
flags or output formatting, and update `README.md` when usage changes.

# unity-core-modules

Shared TypeScript modules for Vue 3 / Pinia frontend projects.

## Stack

- Node.js `>=26.13.1`.
- TypeScript with `strict` and `noImplicitAny`.
- Vue 3 and Pinia stores.
- Vite library build configured for `cjs`, `es`, and `umd` formats.
- Vitest for focused unit tests.

## Project Layout

- `src/controllers` - browser integrations, runtime controllers, and side-effectful helpers.
- `src/helpers` - reusable pure or mostly pure utilities.
- `src/models` - TypeScript models and enums shared by services and stores.
- `src/services` - API request wrappers and higher-level service functions.
- `src/store` - Pinia stores, mostly using setup-store syntax.
- `tests` - Vitest tests mirroring the `src` structure.
- `docs/ai-context` - instructions intended for AI coding agents.

## Commands

- `yarn dev` - build, then rebuild `dist` on change (for `yarn link`).
- `yarn test` - run Vitest.
- `yarn test:coverage` - run Vitest with coverage.
- `yarn lint` - run ESLint.
- `yarn lint:tsc` - run TypeScript checks.
- `yarn depcruise:check` - run dependency-cruiser thresholds.

## Delivery

Applications install the built package, never the sources:

- Release: semantic-release on `main` tags sources as `src-v<version>` and runs `scripts/release-artifact.mjs`, which commits
  `dist`, `tooling`, `types`, `ai-kit` and a trimmed `package.json` to the `release` branch and tags that commit `v<version>`.
  Applications pin `"unity-core-modules": "upstars-global/unity-core-modules#v<version>"`.
- Task branches: every push builds the same artifact into `build/<branch>` (`.github/workflows/build-branch.yml`).
  A staging application can use `#build/<branch>`; `yarn core:update` or `yarn ci` in the application takes the latest build
  (`yarn ci` calls `tooling/update.mjs --lock-only` before it deletes `node_modules`).
  yarn 1 keeps the commit locked in `yarn.lock` (`yarn install` and `yarn ci` reinstall it, `yarn upgrade` re-resolves
  the whole tree), so `tooling/update.mjs` drops only this package's lock entry and runs `yarn install`.
  The build branch is deleted together with the task branch.
- Release notes: `CHANGELOG.md` from 2.0.0 on, written by semantic-release; 1.x history is in `CHANGELOG-v1.md`, which the package does not ship.
- `node scripts/release-artifact.mjs --branch <name>` without `--push` builds the artifact commit locally and prints its sha.

## Local development

1. In this repository: `yarn link` once, then `yarn dev` — a full build, then `dist` and declarations rebuilt on change.
   Restart `yarn dev` after adding a new module: the list of build entries is read at start.
2. In the application root: `yarn link unity-core-modules`, then its usual `yarn dev` or tests.
3. Back to the installed version: `yarn unlink unity-core-modules && yarn install --force`.

Applications dedupe `vue`, `pinia`, `vue-router`, `vue-i18n` and `dayjs` in their Vite config: a linked package has its own
`node_modules`; a second `pinia` would leave the library stores without the active pinia, a second `dayjs` would miss
the plugins the library registers.

Unit tests of the applications use `unityCoreImports()` from `unity-core-modules/vite` and inline the package, so a root
import does not load the whole library and `vi.mock("unity-core-modules/<path>")` replaces the module behind the barrel.

## AI Context

Before changing code, read:

- `docs/ai-context/project-overview.md`
- `docs/ai-context/frontend-rules.md`
- `docs/ai-context/testing-rules.md`

# Agent guide

Custom oxlint JS plugin (`pasalietis`), used by the other repos through `jsPlugins`.

## Build

- Rules are TypeScript (`src/<rule>.ts`). `dist` is built (`pnpm build`) and committed: Node does not strip types inside `node_modules`, and pnpm blocks build scripts of git dependencies. `pnpm fix` rebuilds it, `pnpm check` fails when it is stale.

## Tests

- Vitest with oxlint's `RuleTester` (`oxlint/plugins-dev`), one `src/<rule>.test.ts` per rule.

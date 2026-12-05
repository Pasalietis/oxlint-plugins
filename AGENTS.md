# Agent guide

Custom oxlint JS plugin (`pasalietis`), used by the other repos through `jsPlugins`.

## Code style

- No code that does nothing useful.
- No ternary operators. A ternary means the logic wants its own small function or an early return.
- Use `||` for defaults. Use `??` only when a falsy value (`0`, `''`, `false`) must be kept.
- Rules are TypeScript (`src/<rule>.ts`). `prepare` builds them to `dist`, because Node does not strip types inside `node_modules`.

## Tests

- Vitest with oxlint's `RuleTester` (`oxlint/plugins-dev`), one `src/<rule>.test.ts` per rule.

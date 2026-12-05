# oxlint-plugins

```sh
pnpm add -D github:Pasalietis/oxlint-plugins
```

It builds on install (`prepare`), so allow that in `pnpm-workspace.yaml`:

```yaml
allowBuilds:
  oxlint-plugins: true
```

`.oxlintrc.json`:

```json
{
  "jsPlugins": ["oxlint-plugins"],
  "rules": { "pasalietis/truthy-length": "error" }
}
```

## Rules

- `truthy-length`: `if (list.length)` over `list.length > 0`, `!list.length` over `list.length === 0`. Autofix. `> 0` is only flagged where the value is used as a condition, so `const hasItems = list.length > 0` stays a boolean.

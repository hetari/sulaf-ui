# ADR-0007: Token contract and RTL

## Status

Accepted

## Date

2026-12-13

## Context

Sulaf items install into projects that pick their own shadcn-vue style, preset, colours and text direction. A component with fixed colours or physical sides looks wrong in some of them. `shadcn-vue migrate rtl` rewrites classes after the install, so it depends on the user running it.

## Decision

- Components use only the standard shadcn tokens. A new token ships with its item in `cssVars`, with light and dark values.
- A theme is a `registry:theme` item with only `cssVars`. No component is copied per theme. The CLI asks before it replaces the user's tokens ([ADR-0003](0003-cli-behaviour.md), S3), so installing a theme is a deliberate step.
- Source files use logical properties from the start.
- Custom components take direction from Reka's `ConfigProvider` or a `dir` prop.

The rules for authors are in [`CONTRIBUTING.md`](../../CONTRIBUTING.md).

In a `reka-nova` project on 2026-12-13, `hello-world`, `border-beam`, `github-stars` and `color-picker` rendered correctly in light, dark and RTL. The colour picker popover, which was not mirrored in ADR-0003 S7, aligned correctly once the app passed `dir` to `ConfigProvider`. Users need to do the same.

## Alternatives

- **Rely on `migrate rtl`:** rejected. Users would have to know to run it.
- **Ship a theme as a `registry:file` CSS file:** rejected. The user would have to import it by hand, and `add` would not apply it.

## Consequences

- A check that flags physical classes in registry files is still to be written. Until then, review catches them.
- A default colour passed as a prop, such as the Border Beam colour, is not a token utility and stays allowed.

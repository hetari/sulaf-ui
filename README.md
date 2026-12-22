# Sulaf

[![CI](https://github.com/hetari/sulaf-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/hetari/sulaf-ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Vue and Nuxt components, composables and Tailwind utilities that you install as source files with the `shadcn-vue` CLI. Sulaf extends [shadcn-vue](https://www.shadcn-vue.com): copy the code into your project and make it yours.

_Sulaf_ (سُلاف) is an Arabic name that means the finest and purest part of something.

> [!NOTE]
> The docs are at [sulaf-qzfg8h.cranl.net](https://sulaf-qzfg8h.cranl.net).

## Install

In a project that has [shadcn-vue set up](https://www.shadcn-vue.com/docs/installation):

```bash
npx shadcn-vue@latest add https://sulaf-qzfg8h.cranl.net/r/reka/color-picker.json
```

Or register the namespace in `components.json`:

```json
{
  "registries": {
    "@sulaf": "https://sulaf-qzfg8h.cranl.net/r/{name}.json"
  }
}
```

```bash
npx shadcn-vue@latest add @sulaf/reka/color-picker
```

Items built on Reka UI are under `reka/`. Composables and utilities have no prefix, such as `@sulaf/use-is-mac`.

## What is inside

| Category      | Items                                                                                                                        |
| :------------ | :--------------------------------------------------------------------------------------------------------------------------- |
| Actions       | action-bar, command-stack, link-overlay, speed-dial, swap                                                                    |
| Animation     | animated-beam, border-beam, marquee, marquee-3d, shine-border                                                                |
| Code          | code-block-diff, code-block-highlight, code-editor, sandbox                                                                  |
| Controls      | angle-slider, timer                                                                                                          |
| Data display  | contribution-heatmap, credit-card, data-grid (with its menus and columns), github-stars, qr-code, show-more, tree-view       |
| Date and time | date-field, mini-calendar, month-picker, time-picker, year-picker                                                            |
| Feedback      | announcement, circular-progress                                                                                              |
| Image effects | compare-slider, image-effect-pixel, image-zoom, pixel-reveal                                                                 |
| Inputs        | color-picker, editable, file-library, file-upload, key-value, mask-input, password-input, phone-input, rating, signature-pad |
| Layout        | card-group, kanban, masonry, sortable, stack                                                                                 |
| Media         | cropper, inline-media, video-player                                                                                          |
| Mockups       | android, browser, iphone                                                                                                     |
| Overlays      | floating-panel, selection-toolbar, tour                                                                                      |
| Selection     | autocomplete, listbox                                                                                                        |
| Composables   | use-github, use-is-mac                                                                                                       |
| Utilities     | hitbox, hover-intent                                                                                                         |

## AI agents

The docs site has an MCP server that gives agents each item's props, events, examples and install command:

```bash
claude mcp add --transport http sulaf https://sulaf-qzfg8h.cranl.net/mcp
```

There is also a skill:

```bash
npx skills add hetari/sulaf-ui --skill sulaf
```

## Development

Node 22.13 or later and pnpm 12.14.

```bash
corepack enable && pnpm install && pnpm dev
```

| Folder              | Content                                       |
| :------------------ | :-------------------------------------------- |
| `packages/registry` | The items, their demos and the registry build |
| `packages/ui`       | shadcn-vue primitives                         |
| `apps/docs`         | The Nuxt docs site                            |

## Relationship to shadcn-vue

Sulaf is an independent project. It is not affiliated with shadcn-vue or shadcn/ui.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), the [code of conduct](CODE_OF_CONDUCT.md) and the [security policy](SECURITY.md).

## License

MIT © [Ebraheem Alhetari](https://github.com/hetari)

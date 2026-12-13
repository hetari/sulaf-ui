---
title: Use Is Mac
description: Shared Mac detection for keyboard hints, so shortcuts show ⌘ on macOS and Ctrl everywhere else.
new: true
beta: true
links:
  shadcn-vue:
    Kbd: https://www.shadcn-vue.com/docs/components/kbd
  VueUse:
    createSharedComposable: https://vueuse.org/shared/createSharedComposable/
    tryOnMounted: https://vueuse.org/shared/tryOnMounted/
---

::component-preview
---

name: use-is-mac/basic
align: center
---

::

`useIsMac` tells you if the browser runs on a Mac. Use it to show `⌘` or `Ctrl` in keyboard hints. In the browser, every caller shares one value.

## Installation

::::doc-tabs{default-value="cli"}
:::doc-tabs-list
::doc-tabs-trigger{value="cli"}
CLI
::

::doc-tabs-trigger{value="manual"}
Manual
::
:::

:::doc-tabs-content{value="cli"}
Add the composable directly by registry URL:

::code-block-command{code="npx shadcn-vue@latest add <NUXT_PUBLIC_REGISTRY_URL>/use-is-mac.json"}
::

Or register the Sulaf namespace once in `components.json`, then install by name:

```json
{
  "registries": {
    "@sulaf": "<NUXT_PUBLIC_REGISTRY_URL>/{name}.json"
  }
}
```

::code-block-command{code="npx shadcn-vue@latest add @sulaf/use-is-mac"}
::

The CLI writes `useIsMac.ts` and `index.ts` to `use-is-mac/` in your composables directory (default `@/composables`).
:::

:::doc-tabs-content{value="manual"}
::steps
::step
Install the dependency:
::

```bash
npm install @vueuse/core
```

::manual-install{folder="hooks/use-is-mac"}
::

::step
Save the files in `composables/use-is-mac/`, the same folder that the CLI uses.
::

::
:::
::::

## API

| Name         | Returns        | Description      |
| :----------- | :------------- | :--------------- |
| `useIsMac()` | `Ref<boolean>` | `true` on a Mac. |

- In a component, the value is `false` on the server and until the component mounts. The server and client HTML match.
- Outside a component, the composable reads the platform immediately. In an SSR app, call it in component `setup`. A first call in a Nuxt plugin can cause a hydration mismatch.

### Package exports

Import the composable by name. Nuxt does not auto-import this file, because it is in a subfolder.

```typescript
import { useIsMac } from "@/composables/use-is-mac/useIsMac";
```

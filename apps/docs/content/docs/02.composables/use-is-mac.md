---
title: Use Is Mac
description: Shared Mac detection for keyboard hints, so shortcuts show ⌘ on macOS and Ctrl everywhere else.
new: true
links:
  shadcn-vue:
    Kbd: https://www.shadcn-vue.com/docs/components/kbd
  VueUse:
    createSharedComposable: https://vueuse.org/shared/createSharedComposable/
    tryOnMounted: https://vueuse.org/shared/tryOnMounted/
item: use-is-mac
---

::component-preview
---

name: use-is-mac/basic
align: center
customize: true
---

::

`useIsMac` tells you if the browser runs on a Mac. Use it to show `⌘` or `Ctrl` in keyboard hints. In the browser, every caller shares one value.

## Installation

::install-tabs{item="use-is-mac"}
The CLI writes `useIsMac.ts` and `index.ts` to `use-is-mac/` in your composables directory (default `@/composables`). If you copy the files by hand, use the same folder.
::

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

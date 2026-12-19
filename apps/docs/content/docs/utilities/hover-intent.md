---
title: Hover Intent
description: A safe triangle for submenus you build in plain HTML. For tooltips, menus and anything else shadcn-vue provides, use shadcn-vue.
new: true
item: hover-intent
---

::component-preview
---

name: hover-intent/basic
align: center
customize: true
---

::

**If you want a tooltip, hover card, dropdown menu or anything else that shadcn-vue provides, use shadcn-vue, not Hover Intent.** The shadcn-vue menus already have a safe triangle in their submenus.

Use `hover-intent` only for a submenu that you build yourself. It adds a safe triangle: an unseen area between the trigger and the submenu. The pointer can cross the items below without opening another submenu.

## Installation

::install-tabs{item="hover-intent"}
::

## Layout

Put `hover-intent` and a side class on the submenu. Its parent holds the trigger too.

```vue
<template>
  <ul>
    <li class="relative">
      <button type="button" tabindex="0">Move to</button>
      <ul class="hover-intent hover-intent-end absolute inset-s-full top-0">
        <li><button type="button">Drafts</button></li>
      </ul>
    </li>
  </ul>
</template>
```

- Always add `hover-intent-end` or `hover-intent-start`. Without one, there is no triangle.
- You position the submenu.
- Do not set `overflow-hidden` or `overflow-auto` on the submenu. It would cut off the triangle.

## API Reference

| Class                | Effect                                                               |
| :------------------- | :------------------------------------------------------------------- |
| `hover-intent`       | Shows the submenu on hover, keyboard focus, or tap on touch screens. |
| `hover-intent-end`   | The submenu is after the trigger. Follows the text direction.        |
| `hover-intent-start` | The submenu is before the trigger. Follows the text direction.       |

| CSS variable | Default | Description                                             |
| :----------- | :------ | :------------------------------------------------------ |
| `--hi-in`    | `100ms` | The delay before the submenu opens.                     |
| `--hi-out`   | `300ms` | The delay before it closes.                             |
| `--hi-row`   | `2rem`  | The height of the trigger row.                          |
| `--hi-x`     | `5rem`  | The length of the triangle.                             |
| `--hi-y`     | unset   | The point of the triangle, from the top of the submenu. |

The triangle is for a mouse or trackpad only. It covers part of the items below, so you cannot click that part while the submenu is open. To see it, add `before:bg-ring/25`.

## Examples

### Follow the pointer

CSS cannot read the pointer, so the triangle starts from the whole trigger row. For a smaller triangle, set `--hi-x` and `--hi-y` on `mousemove`. This step is optional.

```ts
function track({ currentTarget, target, clientX, clientY }: MouseEvent) {
  const submenu = (currentTarget as HTMLElement).querySelector("ul");
  // The triangle stays where the pointer left the trigger.
  if (!submenu || submenu.contains(target as Node)) return;
  const { left, right, top } = submenu.getBoundingClientRect();
  // 8px behind the pointer, so the pointer is inside the triangle.
  submenu.style.setProperty("--hi-x", `${Math.max(left - clientX, clientX - right) + 8}px`);
  submenu.style.setProperty("--hi-y", `${clientY - top}px`);
}
```

Add `@mousemove="track"` to the element that holds the trigger and the submenu.

## Accessibility

| Key             | Description                                                 |
| :-------------- | :---------------------------------------------------------- |
| `Tab`           | Focus on the trigger opens the submenu. Then moves into it. |
| `Shift` + `Tab` | Moves back. The submenu closes after focus leaves.          |

- `Esc` does not close the submenu, so it does not meet [WCAG 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) on its own.
- There are no arrow keys and no menu ARIA states. For a full menu, use the shadcn-vue Dropdown Menu.
- Safari on iOS needs `tabindex="0"` on the trigger, so that a tap opens the submenu.
- With reduced motion, the submenu fades and does not scale.

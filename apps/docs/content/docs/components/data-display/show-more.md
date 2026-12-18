---
title: Show More
description: Cut long content to a few lines, and show the rest with a button.
new: true
component: true
links:
  Reka UI:
    Accordion: https://reka-ui.com/docs/components/accordion
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
item: reka/show-more
---

::component-preview
---

name: show-more/basic
customize: true
replay: true
---

::

`ShowMore` cuts long content to a few lines and adds a button that shows the rest. The button shows only if the content is longer than that. To hide all of the content behind a title, use an [Accordion](https://www.shadcn-vue.com/docs/components/accordion).

## Installation

::install-tabs{item="reka/show-more"}
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import { ShowMore, ShowMoreItem, ShowMoreContent, ShowMoreButton } from "@/components/show-more";
</script>

<template>
  <ShowMore>
    <ShowMoreItem value="item">
      <ShowMoreContent />
      <ShowMoreButton />
    </ShowMoreItem>
  </ShowMore>
</template>
```

## API Reference

### ShowMore

It takes all [Reka UI Accordion root props](https://reka-ui.com/docs/components/accordion#root), such as `type`, `modelValue`, `defaultValue`, and `disabled`. `unmountOnHide` has no effect, because the content is always rendered.

| Prop               | Type      | Default | Description                                                |
| :----------------- | :-------- | :------ | :--------------------------------------------------------- |
| `collapsible`      | `boolean` | `true`  | Lets people close the open item when `type` is `"single"`. |
| `threshold`        | `number`  | `3`     | Lines to show while collapsed.                             |
| `fade`             | `boolean` | `false` | Fades out the bottom of collapsed content.                 |
| `disableAnimation` | `boolean` | `false` | Turns all animation off.                                   |
| `class`            | `string`  | —       | Classes on the root.                                       |

| Emit                | Payload                           | Description             |
| :------------------ | :-------------------------------- | :---------------------- |
| `update:modelValue` | `string \| string[] \| undefined` | The open items changed. |

The height change does not animate if the user turns off motion, even when `disableAnimation` is `false`. If focus moves to a link in the hidden part, the item opens.

### ShowMoreItem

It takes all [Reka UI Accordion item props](https://reka-ui.com/docs/components/accordion#item). `value` is required.

| Slot      | Props                                   |
| :-------- | :-------------------------------------- |
| `default` | `open: boolean`, `isTruncated: boolean` |

| Data Attribute       | Value                              |
| :------------------- | :--------------------------------- |
| `[data-state]`       | `"open" \| "closed"`               |
| `[data-disabled]`    | Present when the item is disabled. |
| `[data-orientation]` | `"horizontal" \| "vertical"`       |

### ShowMoreContent

It takes the [Reka UI Accordion content props](https://reka-ui.com/docs/components/accordion#content) `as` and `asChild`, and `class`.

The collapsed height is `threshold` lines of this element, so set the text size and line height here. Space between paragraphs and images also use this height. Screen readers read all of the content, also while it is collapsed.

| Data Attribute       | Value                              |
| :------------------- | :--------------------------------- |
| `[data-state]`       | `"open" \| "closed"`               |
| `[data-disabled]`    | Present when the item is disabled. |
| `[data-orientation]` | `"horizontal" \| "vertical"`       |

### ShowMoreButton

Built on top of [Button](https://www.shadcn-vue.com/docs/components/button).

It renders only if the content is too long. It shows after the browser measures the content, so it is not in the server HTML.

| Prop      | Type             | Default     | Description            |
| :-------- | :--------------- | :---------- | :--------------------- |
| `variant` | Button `variant` | `"default"` | Button style.          |
| `size`    | Button `size`    | `"default"` | Button size.           |
| `class`   | `string`         | —           | Classes on the button. |

| Data Attribute       | Value                              |
| :------------------- | :--------------------------------- |
| `[data-state]`       | `"open" \| "closed"`               |
| `[data-disabled]`    | Present when the item is disabled. |
| `[data-orientation]` | `"horizontal" \| "vertical"`       |

#### Functions

| Function                 | Returns               | Description                       |
| :----------------------- | :-------------------- | :-------------------------------- |
| `useShowMoreRootContext` | `ShowMoreRootContext` | Call it in a child of `ShowMore`. |
| `useShowMoreItemContext` | `ShowMoreItemContext` | Call it in a child of an item.    |

#### Exported types

| Name                   | Shape                                    | Description                    |
| :--------------------- | :--------------------------------------- | :----------------------------- |
| `ShowMoreProps`        | `AccordionRootProps` and the props above | See **ShowMore**.              |
| `ShowMoreEmits`        | `AccordionRootEmits`                     | See **ShowMore**.              |
| `ShowMoreItemProps`    | `AccordionItemProps` and `class`         | See **ShowMoreItem**.          |
| `ShowMoreContentProps` | `{ as, asChild, class }`                 | See **ShowMoreContent**.       |
| `ShowMoreButtonProps`  | `{ variant, size, as, asChild, class }`  | See **ShowMoreButton**.        |
| `ShowMoreRootContext`  | `{ threshold, fade, disableAnimation }`  | State shared by all the parts. |
| `ShowMoreItemContext`  | `{ isTruncated }`                        | State of one item.             |

### Package exports

```typescript
import {
  ShowMore,
  ShowMoreButton,
  ShowMoreContent,
  ShowMoreItem,
  useShowMoreItemContext,
  useShowMoreRootContext,
} from "@/components/show-more";

export type {
  ShowMoreButtonProps,
  ShowMoreContentProps,
  ShowMoreEmits,
  ShowMoreItemContext,
  ShowMoreItemProps,
  ShowMoreProps,
  ShowMoreRootContext,
} from "@/components/show-more";
```

## Examples

### More than one item

Set `type="multiple"` to let people open several items at the same time.

::component-preview
---

name: show-more/multiple
customize: true
align: center
replay: true
---

::

### Open from outside

Use `v-model` to read and set the open item.

::component-preview
---

name: show-more/controlled
customize: true
align: center
replay: true
---

::

### No animation

With `disableAnimation`, the content jumps to its new height and the chevron icon in this demo turns at once.

::component-preview
---

name: show-more/no-animation
customize: true
align: center
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [WAI-ARIA Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

| Key                    | Description                                  |
| :--------------------- | :------------------------------------------- |
| `Enter`, `Space`       | On the button, shows more or less.           |
| `Tab`, `Shift + Tab`   | Moves to the next or previous control.       |
| `ArrowUp`, `ArrowDown` | Moves between the buttons of one `ShowMore`. |
| `Home`, `End`          | Moves to the first or last button.           |

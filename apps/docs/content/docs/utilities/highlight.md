---
title: Highlight
description: Tailwind utilities that mark words with a soft pill or a hand-drawn line.
new: true
item: highlight
---

::component-preview
---

name: highlight/basic
align: center
customize: true
---

::

`highlight` makes a few words stand out inside a sentence. Use it for search matches, or for a short phrase that matters. It is plain CSS: Tailwind `@utility` rules that the CLI adds to your stylesheet.

## Installation

:::install-tabs{item="highlight"}
::callout{type="tip" title="Global CSS"}
The CLI **adds the rules from `highlight.css` to your global stylesheet**. It also adds the text colors `info-foreground`, `success-foreground` and `warning-foreground`, and keeps yours if you have them.
::
:::

## Layout

Add one class to the element around the words: `highlight` or `highlight-squiggle`, not both.

```vue
<template>
  <p>Highlight marks <mark class="highlight">search results</mark> in a sentence.</p>
</template>
```

## API Reference

| Class                | Effect                                                            |
| :------------------- | :---------------------------------------------------------------- |
| `highlight`          | A soft pill behind the words.                                     |
| `highlight-squiggle` | A hand-drawn line under the words.                                |
| `highlight-<color>`  | Any theme or Tailwind color, such as `highlight-info-foreground`. |

| CSS variable        | Default          | Description                                   |
| :------------------ | :--------------- | :-------------------------------------------- |
| `--highlight-color` | `var(--primary)` | The color. Set by `highlight-<color>`.        |
| `--highlight-line`  | Two pen strokes  | The shape of the squiggle, as an SVG `url()`. |

## Examples

### Squiggle

A hand-drawn line under a short phrase, in place of the pill.

::component-preview
---

name: highlight/squiggle
align: center
customize: true
---

::

### Colors

One mark for each of five theme colors.

::component-preview
---

name: highlight/colors
align: center
customize: true
---

::

## Notes

### Marking words

CSS cannot search a string. To mark search results, split the text in your code and wrap each match in a `<mark>`. The code of the first demo does this for several words, and can ignore case.

Many screen readers do not announce `<mark>`, so the sentence must make sense without it. The text of a light color, such as `highlight-yellow-300`, is hard to read on a light page.

### `highlight-squiggle`

The words stay in one box, so the line sits under all of them. Use it on a short phrase.

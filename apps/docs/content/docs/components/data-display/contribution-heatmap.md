---
title: Contribution Heatmap
description: Show activity over time in a GitHub-style calendar, from your own data or from a GitHub user.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  shadcn-vue:
    Card: https://www.shadcn-vue.com/docs/components/card
    Tooltip: https://www.shadcn-vue.com/docs/components/tooltip
    Scroll Area: https://www.shadcn-vue.com/docs/components/scroll-area
item: reka/contribution-heatmap
---

::component-preview
---

name: contribution-heatmap/basic
align: center
customize: true
replay: true
---

::

`Heatmap` shows one cell for each day. A stronger color means more activity. Use it for a contribution graph, a habit log or a usage history. Give it a count for each date, or a GitHub username. Dates and labels are in English only.

## Installation

::install-tabs{item="reka/contribution-heatmap"}
The CLI also installs [`useGithub`](/docs/composables/use-github), which the `githubUsername` prop uses.
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  Heatmap,
  HeatmapCell,
  HeatmapContent,
  HeatmapFooter,
  HeatmapGrid,
  HeatmapHeader,
  HeatmapLegend,
  HeatmapMain,
  HeatmapMonths,
  HeatmapRow,
  HeatmapWeekdays,
} from "@/components/contribution-heatmap";
</script>

<template>
  <Heatmap>
    <HeatmapHeader />
    <HeatmapContent>
      <HeatmapMain>
        <HeatmapMonths />
        <HeatmapWeekdays />
        <HeatmapGrid>
          <HeatmapRow>
            <HeatmapCell />
          </HeatmapRow>
        </HeatmapGrid>
      </HeatmapMain>
    </HeatmapContent>
    <HeatmapFooter>
      <HeatmapLegend />
    </HeatmapFooter>
  </Heatmap>
</template>
```

## API Reference

::api-reference{item="reka/contribution-heatmap"}
::

## Examples

### GitHub user

Pass `githubUsername` to get the contributions of the last year. The demo shows the profile from the [`default` slot](#heatmap), and its own loading and error text.

::component-preview
---

name: contribution-heatmap/github
align: center
customize: true
replay: true
---

::

### Two levels

For days that are only active or not, give two thresholds and two classes. The legend then shows two swatches.

::component-preview
---

name: contribution-heatmap/binary
align: center
customize: true
replay: true
---

::

### Custom thresholds

Set [`thresholds`](#heatmap) to choose which counts get which color. The legend shows the same numbers.

::component-preview
---

name: contribution-heatmap/custom-level
align: center
customize: true
replay: true
---

::

### Tooltip and click

Fill the [`tooltip` slot](#heatmapcell) to write your own text. Listen to [`click:cell`](#heatmap) to react to a day.

::component-preview
---

name: contribution-heatmap/tooltip
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the grid, new colors and tooltips show at once.

::component-preview
---

name: contribution-heatmap/no-animation
align: center
customize: true
replay: true
---

::

## Accessibility

### Keyboard Interactions

Follows the [Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) pattern. The grid has one tab stop. Each day is named with its count and date.

| Key                     | Description                                          |
| :---------------------- | :--------------------------------------------------- |
| `Tab` / `Shift` + `Tab` | Moves into and out of the grid.                      |
| `Arrow keys`            | Moves to the next day or week and shows its tooltip. |
| `Enter` / `Space`       | Emits `click:cell` for the focused day.              |
| `Escape`                | Closes the tooltip.                                  |

## Notes

### Heatmap

Built on top of [Card](https://www.shadcn-vue.com/docs/components/card) and [Tooltip](https://www.shadcn-vue.com/docs/components/tooltip).

The root. It builds the days and shares them with its parts.

### HeatmapHeader, HeatmapContent, HeatmapFooter

The header, the body, and the footer of the [Card](https://www.shadcn-vue.com/docs/components/card). The body is a [Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area) that scrolls sideways. Each takes `class`. The header names the heatmap for screen readers.

| Part             | Slot props                                                           |
| :--------------- | :------------------------------------------------------------------- |
| `HeatmapHeader`  | `totalContributions: number`                                         |
| `HeatmapContent` | `isLoading: boolean`, `isError: boolean`, `cells: HeatmapCellProp[]` |

### HeatmapMain, HeatmapMonths, HeatmapWeekdays, HeatmapGrid, HeatmapRow

`HeatmapMain` places the month names, the weekday names, and the grid. These parts take `class`, `as`, and `asChild`.

The `default` slot of `HeatmapGrid` gives `cells` and `cellGrid` (cells as `[row][col]`).

### HeatmapCell

One day, with a [Tooltip](https://www.shadcn-vue.com/docs/components/tooltip).

| Data Attribute | Value                        |
| :------------- | :--------------------------- |
| `[data-state]` | `"open" \| "closed"`         |
| `[data-level]` | Level of the day, from `0`   |
| `[data-date]`  | The day, as `YYYY-MM-DD`     |
| `[data-row]`   | Row in the grid, from `0`    |
| `[data-col]`   | Column in the grid, from `0` |

### HeatmapLegend

Built on top of [Tooltip](https://www.shadcn-vue.com/docs/components/tooltip).

A swatch for each level. It takes `class`, `as`, and `asChild`.

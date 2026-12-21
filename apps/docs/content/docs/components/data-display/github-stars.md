---
title: GitHub Stars
description: A GitHub star count that counts up, fills a star, and bursts sparks. Pass a fixed value or fetch it from GitHub.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  NumberFlow:
    Vue: https://number-flow.barvian.me/vue
  Motion:
    component: https://motion.dev/docs/vue-motion-component
item: reka/github-stars
---

::component-preview
---

name: github-stars/basic
customize: true
replay: true
---

::

`GitHubStars` shows the star count of a repository. Use it on a landing page or next to a repository link. Put the number, star, sparks, and GitHub logo inside it, in any layout. Pass a fixed `value`, or pass `username` and `repo` to get the count from GitHub.

## Installation

::install-tabs{item="reka/github-stars"}
The CLI also installs [`useGithub`](/docs/composables/use-github), which gets the count.
::

## Layout

Import the parts and compose them together.

```vue
<script setup lang="ts">
import {
  GitHubStars,
  GitHubStarsIcon,
  GitHubStarsLogo,
  GitHubStarsNumber,
  GitHubStarsParticles,
} from "@/components/github-stars";
</script>

<template>
  <GitHubStars>
    <GitHubStarsLogo />
    <GitHubStarsNumber />
    <GitHubStarsParticles>
      <GitHubStarsIcon />
    </GitHubStarsParticles>
  </GitHubStars>
</template>
```

## API Reference

::api-reference{item="reka/github-stars"}
::

## Examples

### Full numbers

Pass `format` to show `8,421` instead of the short `8.4k`.

::component-preview
---

name: github-stars/minimal
customize: true
replay: true
---

::

### Fetch from GitHub

Shows the live count of a public repository. The request waits at least 0.5 s, so typing does not use up the GitHub rate limit.

::component-preview
---

name: github-stars/fetch
customize: true
replay: true
---

::

### CTA (icon only)

A "Star on GitHub" pill with no visible count. The star still fills and bursts.

::component-preview
---

name: github-stars/cta
customize: true
replay: true
---

::

### Colors

The sparks take the color of the star. Set `particlesColor` to give them another one.

::component-preview
---

name: github-stars/colors
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, the count and the filled star show at once, and no sparks burst.

::component-preview
---

name: github-stars/no-animation
align: center
customize: true
replay: true
---

::

## Notes

### GitHubStars

The root. It shares the count with the parts inside it, and sets `aria-busy` while the count loads. If a fetch fails, the last count stays.

### GitHubStarsNumber

Counts from 0 to the star count with `NumberFlow`, in GitHub style (`3.2k`).

A screen reader hears the count, then "GitHub stars".

::callout{type="info" title="All NumberFlow props work here"}
`GitHubStarsNumber` passes its attributes to [NumberFlow](https://number-flow.barvian.me/vue). It sets `value` for you, and changes the defaults of `format` and `locales`. All other defaults come from NumberFlow.

To style it, use `class` with `::part(suffix)`, or the `--number-flow-mask-height` and `--number-flow-mask-width` variables. NumberFlow does not support scientific notation, non-Latin digits, or right-to-left locales.
::

### GitHubStarsIcon

A gray star that fills with color as the count goes up, then pops when the count ends. After that it stays full, also when the count changes.

The star is hidden from screen readers, so keep the number or a text label near it.

### GitHubStarsParticles

A burst of dots around its content, usually `GitHubStarsIcon`. The burst starts when the count ends. The dots use the `color` of the icon. If the icon has no `color`, they use the text color of this wrapper.

The dots are hidden from screen readers and do not block clicks. There is no burst with `disableAnimation`, or if the user asks for reduced motion. The count and the star then show their final state at once.

### GitHubStarsLogo

The GitHub mark, named "GitHub" for screen readers. It has no props. Set its size and color with `class`, such as `class="size-4"`.

#### GitHubStarsContext

Injected by `GitHubStars` (`useGitHubStarsContext`).

| Field          | Type                       | Description                                                 |
| :------------- | :------------------------- | :---------------------------------------------------------- |
| `stars`        | `Ref<number>`              | Target count.                                               |
| `displayStars` | `Ref<number>`              | Animated count on its way to `stars`. Drives the star fill. |
| `isLoading`    | `Ref<boolean>`             | True while the count loads: during a fetch or a `delay`.    |
| `isComplete`   | `Ref<boolean>`             | `displayStars === stars` and `stars > 0`. Starts the burst. |
| `animated`     | `Ref<boolean>`             | False with `disableAnimation` or reduced motion.            |
| `starColor`    | `Ref<string \| undefined>` | Color of `GitHubStarsIcon`, so the particles can match it.  |

#### Composables

| Name                     | Parameters                            | Returns              | Description                                                                            |
| :----------------------- | :------------------------------------ | :------------------- | :------------------------------------------------------------------------------------- |
| `useGitHubStarsProvider` | `options`: `MaybeRefOrGetter<object>` | `GitHubStarsContext` | Used by `GitHubStars`. Takes `username`, `repo`, `value`, `delay`, `disableAnimation`. |
| `useGitHubStarsContext`  | —                                     | `GitHubStarsContext` | Inject context; throws outside `GitHubStars`.                                          |

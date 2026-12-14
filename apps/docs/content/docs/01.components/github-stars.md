---
title: GitHub Stars
description: Animated GitHub star count with NumberFlow digits, fill icon sync, burst particles, and optional live fetch from the GitHub REST API.
new: true
component: true
links:
  Reka UI:
    Primitive: https://reka-ui.com/docs/utilities/primitive
  NumberFlow:
    Vue: https://number-flow.barvian.me/vue
  Motion:
    component: https://motion.dev/docs/vue-motion-component
    useReducedMotion: https://motion.dev/docs/vue-use-reduced-motion
  VueUse:
    useTransition: https://vueuse.org/core/useTransition/
    usePreferredReducedMotion: https://vueuse.org/core/usePreferredReducedMotion/
    useMounted: https://vueuse.org/core/useMounted/
    useTimeoutFn: https://vueuse.org/shared/useTimeoutFn/
    watchImmediate: https://vueuse.org/shared/watchImmediate/
    tryOnScopeDispose: https://vueuse.org/shared/tryOnScopeDispose/
    useFetch: https://vueuse.org/core/useFetch/
  GitHub:
    REST repositories: https://docs.github.com/en/rest/repos/repos
item: reka/github-stars
---

::component-preview
---

name: github-stars/basic
customize: true
replay: true
---

::

`GitHubStars` shows the star count of a repository. Put the number, star icon, particles, and GitHub logo inside it, in any layout. Pass a fixed `value`, or pass `username` and `repo` to get the count from GitHub in the browser.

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

A "Star on GitHub" button with no visible count. The star still fills and bursts.

::component-preview
---

name: github-stars/cta
customize: true
replay: true
---

::

### Colors

The particles take the color of the star. Set `particlesColor` on `GitHubStarsParticles` to give them another one.

::component-preview
---

name: github-stars/colors
customize: true
replay: true
---

::

## API Reference

### GitHubStars

The root. It shares the count with the parts inside it. It renders a `div` and sets `aria-busy` while the count loads. If a fetch fails, the last count stays.

| Prop       | Type      | Default | Description                                                                                       |
| :--------- | :-------- | :------ | :------------------------------------------------------------------------------------------------ |
| `username` | `string`  | —       | GitHub owner for REST fetch.                                                                      |
| `repo`     | `string`  | —       | Repository name for REST fetch.                                                                   |
| `value`    | `number`  | —       | Fixed star count; when set, fetch is skipped.                                                     |
| `delay`    | `number`  | `0`     | Seconds to wait before the count starts. A fetch always waits at least 0.5 s for input to settle. |
| `as`       | `string`  | `"div"` | Element or component to render.                                                                   |
| `asChild`  | `boolean` | `false` | Merge onto a single child via Reka UI `Primitive` `as-child`.                                     |
| `class`    | `string`  | —       | Classes on the root.                                                                              |

#### Slots

| Slot      | Description                                                                                            |
| :-------- | :----------------------------------------------------------------------------------------------------- |
| `default` | `GitHubStarsNumber`, `GitHubStarsIcon`, `GitHubStarsParticles`, `GitHubStarsLogo`, or your own layout. |

### GitHubStarsNumber

Counts from 0 to the star count with `NumberFlow`, in GitHub style (`3.2k`).

| Prop      | Type                   | Default                                             | Description                  |
| :-------- | :--------------------- | :-------------------------------------------------- | :--------------------------- |
| `format`  | `Format`               | `{ notation: "compact", maximumFractionDigits: 1 }` | `Intl.NumberFormat` options. |
| `locales` | `Intl.LocalesArgument` | `"en"`                                              | `Intl.NumberFormat` locales. |

A screen reader hears the count, then "GitHub stars".

::callout{type="info" title="All NumberFlow props work here"}
`GitHubStarsNumber` passes its attributes to [NumberFlow](https://number-flow.barvian.me/vue). It sets `value` for you, and changes the defaults of `format` and `locales` as the table shows. All other defaults come from NumberFlow.

To style it, use `class` with `::part(suffix)`, or the `--number-flow-mask-height` and `--number-flow-mask-width` variables. NumberFlow does not support scientific notation, non-Latin digits, or right-to-left locales.
::

### GitHubStarsIcon

A gray star that fills with color as the count goes up.

| Prop       | Type              | Default | Description                                                                                    |
| :--------- | :---------------- | :------ | :--------------------------------------------------------------------------------------------- |
| `color`    | `string \| Color` | —       | Color of the filled star: a CSS color string or a Reka UI `Color`. Omit to use the text color. |
| `size`     | `number`          | —       | Width and height in px. Without it the star is 18 px.                                          |
| `delay`    | `number`          | `0`     | Seconds before the star fills.                                                                 |
| `duration` | `number`          | `0.9`   | Seconds the star takes to fill.                                                                |
| `class`    | `string`          | —       | Classes for the icon.                                                                          |

Other attributes go to the root element of the icon. Both stars are hidden from screen readers, so keep the number or a text label near them.

### GitHubStarsParticles

A burst of dots around its content, usually `GitHubStarsIcon`. The burst starts when the star is full. Without an icon, it starts when the count ends. The dots use the `color` of the icon. If the icon has no `color`, they use the text color of this wrapper.

| Prop                 | Type                            | Default    | Description                                                    |
| :------------------- | :------------------------------ | :--------- | :------------------------------------------------------------- |
| `particlesColor`     | `string \| Color`               | —          | Color of the particles. Omit to match the star.                |
| `particlesSize`      | `number`                        | `4`        | Particle diameter in px.                                       |
| `particlesCount`     | `number`                        | `6`        | Number of particles.                                           |
| `particlesRadius`    | `number`                        | `30`       | Travel radius in px.                                           |
| `particlesSpread`    | `number`                        | `360`      | Arc spread in degrees.                                         |
| `particlesDuration`  | `number`                        | `0.8`      | Seconds each particle flies.                                   |
| `particlesHoldDelay` | `number`                        | `0.05`     | Seconds between particles.                                     |
| `particlesDelay`     | `number`                        | `0`        | Seconds before the burst. The particles are hidden until then. |
| `particlesOrder`     | `"first" \| "last" \| "random"` | `"random"` | Which particle leaves first.                                   |
| `particlesInherit`   | `boolean`                       | `false`    | Take color, size, radius, delay and duration from the star.    |

With `particlesInherit`, the props for those five values are ignored. Size and radius grow with the `size` of the icon: an 18 px star gives 4 px particles and a 30 px radius.

The dots are hidden from screen readers and do not block clicks. There is no burst if the user turns off motion.

#### Slots

| Slot      | Description                        |
| :-------- | :--------------------------------- |
| `default` | The element the dots burst around. |

### GitHubStarsLogo

The GitHub mark, named "GitHub" for screen readers. It has no props. Set its size and color with `class`, such as `class="size-4"`.

#### Exported types

| Name                        | Shape | Description                                                |
| :-------------------------- | :---- | :--------------------------------------------------------- |
| `GitHubStarsProps`          | —     | Root props; see **GitHubStars** table.                     |
| `GitHubStarsNumberProps`    | —     | See **GitHubStarsNumber** table.                           |
| `GitHubStarsIconProps`      | —     | See **GitHubStarsIcon** table.                             |
| `GitHubStarsParticlesProps` | —     | See **GitHubStarsParticles** table.                        |
| `GitHubStarsContext`        | —     | Provider context; see **GitHubStarsContext** fields below. |
| `GitHubStarsStarState`      | —     | What `GitHubStarsIcon` shares with the particles.          |

#### GitHubStarsContext

Injected by `GitHubStars` (`useGitHubStarsContext`).

| Field          | Type                                     | Description                                                          |
| :------------- | :--------------------------------------- | :------------------------------------------------------------------- |
| `stars`        | `Ref<number>`                            | Target count.                                                        |
| `displayStars` | `Ref<number>`                            | Animated count on its way to `stars`; drives the fill and particles. |
| `isLoading`    | `Ref<boolean>`                           | True while the count loads: during a fetch or a `delay`.             |
| `isComplete`   | `Ref<boolean>`                           | `displayStars === stars` and `stars > 0`.                            |
| `star`         | `Ref<GitHubStarsStarState \| undefined>` | Color, size, delay, duration and `isFull` of `GitHubStarsIcon`.      |

#### Composables and functions

| Name                     | Parameters                                                      | Returns              | Description                                                        |
| :----------------------- | :-------------------------------------------------------------- | :------------------- | :----------------------------------------------------------------- |
| `useGitHubStarsProvider` | `options`: `MaybeRefOrGetter<object>`                           | `GitHubStarsContext` | Used by `GitHubStars`. Takes `username`, `repo`, `value`, `delay`. |
| `useGitHubStarsContext`  | —                                                               | `GitHubStarsContext` | Inject context; throws outside `GitHubStars`.                      |
| `useAnimatedStarCount`   | `starsSource`: `Ref<number>`, `options?`: `{ delay, duration }` | `Ref<number>`        | Counts from 0, then from old to new. In seconds. Default 0.9 s.    |

### Package exports

```typescript
import {
  GitHubStars,
  GitHubStarsNumber,
  GitHubStarsIcon,
  GitHubStarsParticles,
  GitHubStarsLogo,
  useAnimatedStarCount,
  useGitHubStarsContext,
  useGitHubStarsProvider,
} from "@/components/github-stars";
import type {
  GitHubStarsContext,
  GitHubStarsIconProps,
  GitHubStarsNumberProps,
  GitHubStarsParticlesProps,
  GitHubStarsProps,
  GitHubStarsStarState,
} from "@/components/github-stars";
```

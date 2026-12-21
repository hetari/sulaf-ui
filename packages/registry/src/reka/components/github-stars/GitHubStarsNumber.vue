<script setup lang="ts">
import NumberFlow from "@number-flow/vue";
import { useMounted } from "@vueuse/core";

import type { GitHubStarsNumberProps } from "./types";
import { useGitHubStarsContext } from "./useGitHubStars";

// NumberFlow props and events, such as `prefix` or `trend`, go to NumberFlow.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<GitHubStarsNumberProps>(), {
  format: () => ({ notation: "compact", maximumFractionDigits: 1 }),
  locales: "en",
});

const { stars, animated } = useGitHubStarsContext();

// NumberFlow animates changes only, so the count starts from 0.
const mounted = useMounted();
</script>

<template>
  <span data-slot="github-stars-number">
    <!-- `lowercase` turns the compact "K" into GitHub's "k". -->
    <NumberFlow
      v-bind="$attrs"
      :value="mounted || !animated ? stars : 0"
      :animated="animated && $attrs.animated !== false"
      :format="props.format"
      :locales="props.locales"
      class="tabular-nums [&::part(compact)]:lowercase"
    />
    <span class="sr-only"> GitHub stars</span>
  </span>
</template>

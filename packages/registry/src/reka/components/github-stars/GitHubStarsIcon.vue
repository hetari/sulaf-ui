<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnScopeDispose, watchImmediate } from "@vueuse/core";
import { computed } from "vue";

import GitHubStarsStar from "./GitHubStarsStar.vue";
import type { GitHubStarsIconProps } from "./types";
import { toCssColor, useAnimatedStarCount, useGitHubStarsContext } from "./useGitHubStars";

const props = withDefaults(defineProps<GitHubStarsIconProps>(), {
  size: undefined,
  delay: 0,
  duration: 0.9,
});

const { stars, star } = useGitHubStarsContext();

const color = computed(() => toCssColor(props.color));
const filledStars = useAnimatedStarCount(stars, {
  delay: () => props.delay,
  duration: () => props.duration,
});

const state = computed(() => ({
  color: color.value,
  size: props.size ?? 18,
  delay: props.delay,
  duration: props.duration,
  isFull: stars.value > 0 && filledStars.value === stars.value,
}));
watchImmediate(state, (value) => (star.value = value));
tryOnScopeDispose(() => (star.value = undefined));

/** Clips the filled star from the top. It stays full while the count goes down. */
const fillStyle = computed(() => {
  const filled = stars.value > 0 ? Math.min(filledStars.value / stars.value, 1) : 0;
  return { color: color.value, clipPath: `inset(${100 - filled * 100}% 0 0 0)` };
});
</script>

<template>
  <div
    data-slot="github-stars-icon"
    :class="cn('relative size-[18px]', props.class)"
    :style="props.size ? { width: `${props.size}px`, height: `${props.size}px` } : undefined"
  >
    <GitHubStarsStar
      class="size-full fill-muted-foreground/30 stroke-muted-foreground/30 [&_path]:[stroke:inherit]"
    />
    <GitHubStarsStar
      class="absolute inset-0 size-full fill-current stroke-current [&_path]:[stroke:inherit]"
      :style="fillStyle"
    />
  </div>
</template>

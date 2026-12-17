<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnScopeDispose, watchImmediate } from "@vueuse/core";
import { computed } from "vue";

import GitHubStarsStar from "./GitHubStarsStar.vue";
import type { GitHubStarsIconProps } from "./types";
import { toCssColor, useGitHubStarsContext } from "./useGitHubStars";

const props = defineProps<GitHubStarsIconProps>();

const { stars, displayStars, starColor } = useGitHubStarsContext();

const color = computed(() => toCssColor(props.color));
watchImmediate(color, (value) => (starColor.value = value));
tryOnScopeDispose(() => (starColor.value = undefined));

/** Clips the filled star from the top. It stays full while the count goes down. */
const fillStyle = computed(() => {
  const filled = stars.value > 0 ? Math.min(displayStars.value / stars.value, 1) : 0;
  return { color: color.value, clipPath: `inset(${100 - filled * 100}% 0 0 0)` };
});
</script>

<template>
  <div
    data-slot="github-stars-icon"
    :class="cn('relative size-[18px]', props.class)"
    :style="props.size ? { width: `${props.size}px`, height: `${props.size}px` } : undefined"
  >
    <GitHubStarsStar class="size-full fill-muted-foreground/30 stroke-muted-foreground/30" />
    <GitHubStarsStar
      class="absolute inset-0 size-full fill-current stroke-current"
      :style="fillStyle"
    />
  </div>
</template>

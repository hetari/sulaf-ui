<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnScopeDispose, watchImmediate } from "@vueuse/core";
import { motion } from "motion-v";
import { computed } from "vue";

import GitHubStarsStar from "./GitHubStarsStar.vue";
import { SPRING_PRESS } from "./motion";
import type { GitHubStarsIconProps } from "./types";
import { toCssColor, useGitHubStarsContext } from "./useGitHubStars";

const props = defineProps<GitHubStarsIconProps>();

const { stars, displayStars, animated, starColor } = useGitHubStarsContext();

const color = computed(() => toCssColor(props.color));
watchImmediate(color, (value) => (starColor.value = value));
tryOnScopeDispose(() => (starColor.value = undefined));

/** From 0 to 1. It only rises, so a new count does not empty the star in one frame. */
const filled = computed<number>((previous = 0) =>
  stars.value > 0 ? Math.min(Math.max(displayStars.value / stars.value, previous), 1) : 0,
);
/** Clips the filled star from the top. */
const fillStyle = computed(() => ({
  color: color.value,
  clipPath: `inset(${100 - filled.value * 100}% 0 0 0)`,
}));

/** The star winds up while the count runs, and springs back as the sparks fly. */
const counting = computed(() => animated.value && displayStars.value !== stars.value);
</script>

<template>
  <div
    data-slot="github-stars-icon"
    :class="cn('relative size-[18px]', props.class)"
    :style="props.size ? { width: `${props.size}px`, height: `${props.size}px` } : undefined"
  >
    <!-- Its own element, so a transform in `class` on the root still works. -->
    <motion.div
      class="relative size-full"
      :initial="{ scale: 1 }"
      :animate="{ scale: counting ? 0.8 : 1 }"
      :transition="animated ? SPRING_PRESS : { duration: 0 }"
    >
      <GitHubStarsStar class="size-full fill-muted-foreground/30 stroke-muted-foreground/30" />
      <GitHubStarsStar
        class="absolute inset-0 size-full fill-current stroke-current"
        :style="fillStyle"
      />
    </motion.div>
  </div>
</template>

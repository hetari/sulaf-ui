<script setup lang="ts">
import { Star } from "@lucide/vue";
import { computed } from "vue";

import { useGitHubStarsContext } from "./useGitHubStars";

const props = withDefaults(
  defineProps<{
    color?: string;
    activeClass?: string;
  }>(),
  { color: "currentColor" },
);

const { stars, displayStars, isComplete } = useGitHubStarsContext();

const fillPercentage = computed(() =>
  stars.value > 0 ? (displayStars.value / stars.value) * 100 : 0,
);

const clipPath = computed(() => {
  const pct = fillPercentage.value;
  const inset = isComplete.value ? pct : Math.max(0, pct - 10);
  return `inset(${100 - inset}% 0 0 0)`;
});
</script>

<template>
  <div class="relative">
    <Star
      aria-hidden="true"
      class="size-[18px] fill-neutral-300 stroke-neutral-300 dark:fill-neutral-700 dark:stroke-neutral-700 [&_path]:[stroke:inherit]"
    />
    <Star
      aria-hidden="true"
      :class="['absolute inset-0 size-[18px] [&_path]:[stroke:inherit]', props.activeClass]"
      :style="{
        fill: color,
        stroke: color,
        clipPath,
      }"
    />
  </div>
</template>

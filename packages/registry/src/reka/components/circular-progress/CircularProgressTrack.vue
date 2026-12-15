<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import { injectCircularProgressContext } from "./context";
import type { CircularProgressTrackProps } from "./types";

const props = defineProps<CircularProgressTrackProps>();
const { size, thickness } = injectCircularProgressContext();
</script>

<template>
  <circle
    data-slot="circular-progress-track"
    :cx="size / 2"
    :cy="size / 2"
    :r="Math.max(0, (size - thickness) / 2)"
    :stroke-width="thickness"
    :class="cn('stroke-muted', props.class)"
  />
</template>

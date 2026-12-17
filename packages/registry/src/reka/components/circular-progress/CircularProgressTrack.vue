<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import { injectCircularProgressContext } from "./context";
import type { CircularProgressTrackProps } from "./types";

const props = defineProps<CircularProgressTrackProps>();
const { size, thickness, radius } = injectCircularProgressContext();
</script>

<template>
  <circle
    data-slot="circular-progress-track"
    :cx="size / 2"
    :cy="size / 2"
    :r="radius"
    :stroke-width="thickness"
    :class="cn('stroke-current/20', props.class)"
  />
</template>

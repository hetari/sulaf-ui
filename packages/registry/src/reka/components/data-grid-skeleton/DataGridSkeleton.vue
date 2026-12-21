<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { DataGridSkeletonProps } from "./types";

const props = withDefaults(defineProps<DataGridSkeletonProps>(), { label: "Loading rows" });
</script>

<template>
  <div
    role="status"
    data-slot="data-grid-skeleton"
    :class="cn('flex w-full flex-col gap-4', props.class)"
  >
    <span class="sr-only">{{ label }}</span>
    <slot />
  </div>
</template>

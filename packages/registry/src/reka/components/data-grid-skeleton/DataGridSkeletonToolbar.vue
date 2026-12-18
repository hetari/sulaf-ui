<script setup lang="ts">
import { Skeleton } from "@sulaf/ui/components/ui/skeleton";
import { cn } from "@sulaf/ui/lib/utils";

import type { DataGridSkeletonToolbarProps } from "./types";

const props = withDefaults(defineProps<DataGridSkeletonToolbarProps>(), { actionCount: 4 });
</script>

<template>
  <div
    aria-hidden="true"
    data-slot="data-grid-skeleton-toolbar"
    :class="cn('flex items-center gap-2 self-end', props.class)"
  >
    <Skeleton
      v-for="action in actionCount"
      :key="action"
      :class="cn('h-8 w-20 motion-reduce:animate-none', disableAnimation && 'animate-none')"
    />
  </div>
</template>

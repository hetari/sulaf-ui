<script setup lang="ts">
import { Skeleton } from "@sulaf/ui/components/ui/skeleton";
import { cn } from "@sulaf/ui/lib/utils";

import type { DataGridSkeletonGridProps } from "./types";

const props = withDefaults(defineProps<DataGridSkeletonGridProps>(), {
  rowCount: 8,
  columnCount: 5,
});
</script>

<template>
  <div
    aria-hidden="true"
    data-slot="data-grid-skeleton-grid"
    :class="cn('w-full overflow-hidden rounded-2xl border', props.class)"
  >
    <!-- The first row is the header. Rows are as tall as short rows of the grid. -->
    <div v-for="row in rowCount + 1" :key="row" class="flex h-9 border-b last:border-b-0">
      <div
        v-for="column in columnCount"
        :key="column"
        class="flex flex-1 items-center border-e px-2 last:border-e-0"
      >
        <Skeleton
          :class="
            cn(
              'h-3.5 w-2/3 motion-reduce:animate-none',
              row === 1 && 'w-1/3',
              disableAnimation && 'animate-none',
            )
          "
        />
      </div>
    </div>
  </div>
</template>

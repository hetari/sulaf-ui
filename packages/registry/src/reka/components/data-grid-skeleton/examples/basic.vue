<script setup lang="ts">
import type {
  DataGridSkeletonGridProps,
  DataGridSkeletonToolbarProps,
} from "@sulaf/registry/reka/components/data-grid-skeleton";

const props = withDefaults(
  defineProps<DataGridSkeletonGridProps & Pick<DataGridSkeletonToolbarProps, "actionCount">>(),
  { rowCount: 8, columnCount: 5, actionCount: 4, disableAnimation: false },
);
</script>

<template>
  <DataGridSkeleton>
    <DataGridSkeletonToolbar
      :action-count="props.actionCount"
      :disable-animation="props.disableAnimation"
    />
    <DataGridSkeletonGrid
      :row-count="props.rowCount"
      :column-count="props.columnCount"
      :disable-animation="props.disableAnimation"
      :class="props.class"
    />
  </DataGridSkeleton>
</template>

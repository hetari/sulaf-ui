<script setup lang="ts">
import { ChevronDown } from "@lucide/vue";
import { Skeleton } from "@sulaf/ui/components/ui/skeleton";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { DataGridVariantIcon, getLabel, getMeta, getVariant, hasData } from "../data-grid";
import type { DataGridColumn } from "../data-grid";
import type { DataGridSkeletonGridProps } from "./types";

const props = withDefaults(defineProps<DataGridSkeletonGridProps>(), {
  rowCount: 8,
  columnCount: 5,
});

/** The columns of the grid in display order, or equal columns when there is no grid. */
const columns = computed<(DataGridColumn | undefined)[]>(() => {
  const table = props.grid?.table;
  if (!table) return Array.from({ length: props.columnCount });
  return [
    ...table.getStartVisibleLeafColumns(),
    ...table.getCenterVisibleLeafColumns(),
    ...table.getEndVisibleLeafColumns(),
  ];
});

// Flex shares the free space by size, which is how the grid stretches its columns.
const getStyle = (column: DataGridColumn | undefined) =>
  column && {
    flex: `${props.stretchColumns && column.getCanResize() ? column.getSize() : 0} 0 ${column.getSize()}px`,
  };

/** The same height as the rows of the grid. */
const ROWS = { short: "h-9", medium: "h-14", tall: "h-19", "extra-tall": "h-24" };

/** What a body cell stands in for. */
function getKind(column: DataGridColumn | undefined) {
  if (!column) return "text";
  if (!hasData(column)) {
    if (column.id === "select") return "checkbox";
    return column.id === "actions" ? "none" : "text";
  }
  const variant = getVariant(column);
  if (variant === "boolean") return "checkbox";
  return variant === "number" ? "number" : "text";
}

// Picked by position, not at random, so a new render keeps every length.
const WIDTHS = ["w-3/5", "w-4/5", "w-1/2", "w-2/3", "w-3/4"];
const NUMBER_WIDTHS = ["w-2/5", "w-1/3", "w-1/2"];
const pick = (widths: string[], row: number, column: number) =>
  widths[(row * 3 + column * 2) % widths.length];

const animation = computed(() =>
  cn("motion-reduce:animate-none", props.disableAnimation && "animate-none"),
);
</script>

<template>
  <div
    aria-hidden="true"
    data-slot="data-grid-skeleton-grid"
    :dir="grid?.dir"
    :class="cn('w-full overflow-hidden rounded-xl border text-sm', props.class)"
  >
    <!-- The header. Its border adds to its height, as in the grid. -->
    <div class="box-content flex h-9 border-b">
      <div
        v-for="(column, index) in columns"
        :key="column?.id ?? index"
        :class="
          cn('flex min-w-0 items-center gap-2 border-e px-2', !column && 'flex-1 last:border-e-0')
        "
        :style="getStyle(column)"
      >
        <template v-if="column && hasData(column)">
          <span class="text-muted-foreground flex [&_svg]:size-3.5 [&_svg]:shrink-0">
            <component :is="getMeta(column).icon" v-if="getMeta(column).icon" />
            <DataGridVariantIcon v-else :variant="getVariant(column)" />
          </span>
          <span class="truncate font-medium">{{ getLabel(column) }}</span>
          <ChevronDown class="text-muted-foreground ms-auto size-3.5 shrink-0" />
        </template>
        <Skeleton
          v-else-if="getKind(column) === 'checkbox'"
          :class="cn('mx-auto size-4 rounded-[4px]', animation)"
        />
        <Skeleton v-else-if="getKind(column) !== 'none'" :class="cn('h-3.5 w-1/3', animation)" />
      </div>
    </div>

    <div
      v-for="row in rowCount"
      :key="row"
      :class="cn('flex border-b', ROWS[grid?.rowHeight ?? 'short'], !grid && 'last:border-b-0')"
    >
      <div
        v-for="(column, index) in columns"
        :key="column?.id ?? index"
        :class="cn('flex min-w-0 items-center border-e px-2', !column && 'flex-1 last:border-e-0')"
        :style="getStyle(column)"
      >
        <Skeleton
          v-if="getKind(column) === 'checkbox'"
          :class="cn('mx-auto size-4 rounded-[4px]', animation)"
        />
        <Skeleton
          v-else-if="getKind(column) === 'number'"
          :class="cn('ms-auto h-3.5', pick(NUMBER_WIDTHS, row, index), animation)"
        />
        <Skeleton
          v-else-if="getKind(column) === 'text'"
          :class="cn('h-3.5', pick(WIDTHS, row, index), animation)"
        />
      </div>
    </div>
  </div>
</template>

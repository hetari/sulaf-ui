<script setup lang="ts">
import { ArrowUpDown } from "@lucide/vue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@sulaf/ui/components/ui/select";
import { cn } from "@sulaf/ui/lib/utils";
import type { ColumnSort } from "@tanstack/vue-table";
import { reactiveOmit } from "@vueuse/core";
import { computed } from "vue";

import { getLabel, hasData, popupMotion } from "../data-grid";
import { DataGridRuleMenu } from "../data-grid-rule-menu";
import type { DataGridSortMenuProps } from "./types";

const props = defineProps<DataGridSortMenuProps>();
const forwarded = reactiveOmit(props, "grid");

const sorting = computed({
  get: () => props.grid.table.atoms.sorting.get(),
  set: (next: ColumnSort[]) => props.grid.table.setSorting(next),
});
const columns = computed(() =>
  props.grid.table.getAllLeafColumns().filter((column) => hasData(column) && column.getCanSort()),
);
// A table that turned multi-sort off must not get a second sort from this menu.
const maxSorts = computed(() => {
  const { enableMultiSort, maxMultiSortColCount } = props.grid.table.options;
  return enableMultiSort === false ? 1 : maxMultiSortColCount;
});
</script>

<template>
  <DataGridRuleMenu
    v-bind="forwarded"
    v-model="sorting"
    :columns="columns"
    :max-rules="maxSorts"
    :create-rule="(column, previous) => ({ id: column.id, desc: previous?.desc ?? false })"
    label="Sort"
    title="Sort by"
    empty-title="No sorting yet"
    add-label="Add sort"
    data-slot="data-grid-sort-menu"
  >
    <template v-if="$slots.default" #default><slot /></template>
    <template #icon><ArrowUpDown /></template>
    <template #rule="{ rule, column, update }">
      <Select
        :model-value="rule.desc ? 'desc' : 'asc'"
        @update:model-value="update({ desc: $event === 'desc' })"
      >
        <SelectTrigger size="sm" :aria-label="`Direction of ${getLabel(column)}`" class="w-32">
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          :class="
            cn('origin-(--reka-select-content-transform-origin)', popupMotion(disableAnimation))
          "
        >
          <SelectItem value="asc">Ascending</SelectItem>
          <SelectItem value="desc">Descending</SelectItem>
        </SelectContent>
      </Select>
    </template>
  </DataGridRuleMenu>
</template>

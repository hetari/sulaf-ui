<script setup lang="ts">
import { ListIcon } from "@lucide/vue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@sulaf/ui/components/ui/select";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { computed } from "vue";

import {
  getFilterOperators,
  getLabel,
  getVariant,
  hasData,
  needsFilterValue,
  popupMotion,
} from "../data-grid";
import type { DataGridColumn, DataGridFilterOperator, DataGridFilterValue } from "../data-grid";
import { DataGridRuleMenu } from "../data-grid-rule-menu";
import DataGridFilterInput from "./DataGridFilterInput.vue";
import type { DataGridFilterMenuProps } from "./types";

type Filter = { id: string; value: DataGridFilterValue };

const props = defineProps<DataGridFilterMenuProps>();
const forwarded = reactiveOmit(props, "grid", "class");

const filters = computed({
  get: () => props.grid.table.atoms.columnFilters.get() as Filter[],
  set: (next) => props.grid.table.setColumnFilters(next),
});
const columns = computed(() =>
  props.grid.table.getAllLeafColumns().filter((column) => hasData(column) && column.getCanFilter()),
);

// A new column starts empty, because the old value can be of another type.
const createFilter = (column: DataGridColumn): Filter => ({
  id: column.id,
  value: { operator: getFilterOperators(getVariant(column))[0]!.value },
});
</script>

<template>
  <DataGridRuleMenu
    v-bind="forwarded"
    v-model="filters"
    :columns="columns"
    :create-rule="createFilter"
    label="Filter"
    title="Show rows where all of these match"
    empty-title="No filters yet"
    add-label="Add filter"
    data-slot="data-grid-filter-menu"
    :class="cn('w-[min(36rem,calc(100vw-2rem))]', props.class)"
  >
    <template v-if="$slots.default" #default><slot /></template>
    <template #icon><ListIcon /></template>
    <template #rule="{ rule, column, update }">
      <Select
        :model-value="rule.value.operator"
        @update:model-value="
          update({ value: { ...rule.value, operator: $event as DataGridFilterOperator } })
        "
      >
        <SelectTrigger size="sm" :aria-label="`Rule of ${getLabel(column)}`" class="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          :class="
            cn('origin-(--reka-select-content-transform-origin)', popupMotion(disableAnimation))
          "
        >
          <SelectItem
            v-for="operator in getFilterOperators(getVariant(column))"
            :key="operator.value"
            :value="operator.value"
          >
            {{ operator.label }}
          </SelectItem>
        </SelectContent>
      </Select>
      <DataGridFilterInput
        v-if="needsFilterValue(rule.value.operator)"
        :model-value="rule.value"
        :column="column"
        :disable-animation="disableAnimation"
        @update:model-value="update({ value: $event })"
      />
    </template>
  </DataGridRuleMenu>
</template>

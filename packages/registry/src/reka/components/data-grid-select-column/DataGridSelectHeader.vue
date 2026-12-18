<script setup lang="ts">
import { Checkbox } from "@sulaf/ui/components/ui/checkbox";
import { computed } from "vue";

import type { DataGridTable } from "../data-grid";

const props = defineProps<{ table: DataGridTable }>();

const state = computed(() => {
  if (props.table.getIsAllRowsSelected()) return true;
  return props.table.getIsSomeRowsSelected() ? "indeterminate" : false;
});
</script>

<template>
  <div class="flex w-full justify-center">
    <Checkbox
      aria-label="Select all rows"
      :model-value="state"
      class="pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3"
      @update:model-value="table.toggleAllRowsSelected($event === true)"
    />
  </div>
</template>

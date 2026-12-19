<script setup lang="ts">
import { Check, Minus } from "@lucide/vue";
import { Checkbox } from "@sulaf/ui/components/ui/checkbox";
import { RovingFocusItem } from "reka-ui";
import { computed } from "vue";

import type { DataGridTable } from "../data-grid";

const props = defineProps<{
  table: DataGridTable;
  /** Id of the column, which names the checkbox as a stop of the header arrow keys. */
  columnId: string;
}>();

const state = computed(() => {
  if (props.table.getIsAllRowsSelected()) return true;
  return props.table.getIsSomeRowsSelected() ? "indeterminate" : false;
});
</script>

<template>
  <div class="flex w-full justify-center">
    <!-- Part of the one tab stop of the header, so the arrow keys reach it. -->
    <RovingFocusItem as-child :tab-stop-id="columnId">
      <Checkbox
        v-slot="{ state: checked }"
        aria-label="Select all rows"
        :model-value="state"
        class="pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3 data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground"
        @update:model-value="table.toggleAllRowsSelected($event === true)"
      >
        <Minus v-if="checked === 'indeterminate'" class="size-3.5" />
        <Check v-else class="size-3.5" />
      </Checkbox>
    </RovingFocusItem>
  </div>
</template>

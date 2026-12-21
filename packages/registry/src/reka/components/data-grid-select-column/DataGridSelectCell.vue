<script setup lang="ts">
import { Checkbox } from "@sulaf/ui/components/ui/checkbox";

import type { DataGridCellPartProps } from "../data-grid";

const props = defineProps<
  DataGridCellPartProps & {
    /** Names a row for screen readers. Without it, the row number is used. */
    rowLabel?: (row: DataGridCellPartProps["cell"]["row"]["original"]) => string;
  }
>();

/** TanStack Table selects every row in between when Shift is down. */
function onClick(event: MouseEvent) {
  const { row } = props.cell;
  row.getToggleSelectedHandler()({
    target: { checked: !row.getIsSelected() },
    shiftKey: event.shiftKey,
  });
}
</script>

<template>
  <div class="flex w-full justify-center">
    <!-- The grid moves focus, so the checkbox is not a tab stop. Enter and Space press it. -->
    <Checkbox
      tabindex="-1"
      :aria-label="`Select ${rowLabel?.(cell.row.original) ?? `row ${cell.row.getDisplayIndex() + 1}`}`"
      :model-value="cell.row.getIsSelected()"
      :disabled="!cell.row.getCanSelect()"
      class="pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-3"
      @click="onClick"
    />
  </div>
</template>

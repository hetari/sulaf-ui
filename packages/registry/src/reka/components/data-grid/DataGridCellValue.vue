<script setup lang="ts">
import { PaperclipIcon } from "@lucide/vue";
import { Badge } from "@sulaf/ui/components/ui/badge";
import { Checkbox } from "@sulaf/ui/components/ui/checkbox";
import { Switch } from "@sulaf/ui/components/ui/switch";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";
import type { Component } from "vue";

import { useDataGridContext } from "./context";
import type { DataGridCellPartProps } from "./types";
import {
  formatValue,
  getChosen,
  getFiles,
  getLabel,
  getMeta,
  getOptions,
  getPosition,
  toHref,
  toText,
} from "./values";

const props = defineProps<DataGridCellPartProps>();

const { grid } = useDataGridContext();

const meta = computed(() => getMeta(props.cell.column));
const value = computed<unknown>(() => props.cell.getValue());
const text = computed(() => formatValue(value.value, props.cell.column, grid.locale));
const isSwitch = computed(
  () => meta.value.variant === "boolean" && meta.value.control === "switch",
);

const isFile = computed(() => meta.value.variant === "file");

/** The files, or the chosen options. A value with no option shows as it is. */
const badges = computed<{ key: string; label: string; icon?: Component }[]>(() => {
  if (isFile.value) return getFiles(value.value).map(({ id, name }) => ({ key: id, label: name }));
  const options = getOptions(meta.value);
  return getChosen(value.value).map((item) => {
    const option = options.find((entry) => entry.value === item);
    return { key: item, label: option?.label ?? item, icon: option?.icon };
  });
});

// From the value itself: `formatValue` can show other text, such as "Website".
const href = computed(() =>
  meta.value.variant === "url" ? toHref(toText(value.value, props.cell.column)) : undefined,
);

const LINES = {
  short: "truncate",
  medium: "line-clamp-2",
  tall: "line-clamp-3",
  "extra-tall": "line-clamp-4",
};

function toggle() {
  if (!grid.canEdit(props.cell.column)) return;
  const position = getPosition(props.cell);
  grid.focusCell(position);
  grid.editCell({ ...position, value: value.value !== true });
}
</script>

<template>
  <div v-if="meta.variant === 'boolean'" data-fit class="flex w-full justify-center">
    <component
      :is="isSwitch ? Switch : Checkbox"
      :model-value="value === true"
      :disabled="!grid.canEdit(cell.column)"
      :aria-label="getLabel(cell.column)"
      tabindex="-1"
      class="disabled:opacity-100"
      @update:model-value="toggle"
    />
  </div>

  <div
    v-else-if="isFile || meta.variant === 'select' || meta.variant === 'multi-select'"
    data-fit
    :class="
      cn(
        'flex max-h-full min-w-0 gap-1 overflow-hidden py-1',
        grid.rowHeight !== 'short' && 'flex-wrap',
      )
    "
  >
    <Badge
      v-for="badge in badges"
      :key="badge.key"
      :variant="isFile ? 'outline' : 'secondary'"
      class="max-w-full"
    >
      <PaperclipIcon v-if="isFile" aria-hidden="true" />
      <component :is="badge.icon" v-else-if="badge.icon" aria-hidden="true" />
      <span class="truncate">{{ badge.label }}</span>
    </Badge>
  </div>

  <a
    v-else-if="href"
    data-fit
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    tabindex="-1"
    class="text-primary truncate underline-offset-4 hover:underline"
    >{{ text }}</a
  >

  <span
    v-else
    data-fit
    :class="
      cn(
        'min-w-0',
        LINES[grid.rowHeight],
        meta.variant === 'number' && 'w-full text-end tabular-nums',
      )
    "
    >{{ text }}</span
  >
</template>

<script setup lang="ts">
import { PaperclipIcon } from "@lucide/vue";
import { Badge } from "@sulaf/ui/components/ui/badge";
import { Checkbox } from "@sulaf/ui/components/ui/checkbox";
import { Switch } from "@sulaf/ui/components/ui/switch";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";
import type { Component } from "vue";

import { useDataGridContext } from "./context";
import type { DataGridCellPartProps, DataGridTone } from "./types";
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

type Pill = { key: string; label: string; icon?: Component; tone?: DataGridTone };

/** The files, or the chosen options. A value with no option shows as it is. */
const badges = computed<Pill[]>(() => {
  if (isFile.value) return getFiles(value.value).map(({ id, name }) => ({ key: id, label: name }));
  const options = getOptions(meta.value);
  return getChosen(value.value).map((item) => {
    const option = options.find((entry) => entry.value === item);
    return { key: item, label: option?.label ?? item, icon: option?.icon, tone: option?.tone };
  });
});

const isList = computed(
  () => isFile.value || meta.value.variant === "select" || meta.value.variant === "multi-select",
);
const isBlank = computed(() => (isList.value ? !badges.value.length : !text.value));

const TONES: Record<DataGridTone, string> = {
  primary: "[--tone:var(--primary)]",
  destructive: "[--tone:var(--destructive)]",
  "chart-1": "[--tone:var(--chart-1)]",
  "chart-2": "[--tone:var(--chart-2)]",
  "chart-3": "[--tone:var(--chart-3)]",
  "chart-4": "[--tone:var(--chart-4)]",
  "chart-5": "[--tone:var(--chart-5)]",
};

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

  <span
    v-else-if="isBlank"
    data-fit
    :class="cn('text-muted-foreground', meta.variant === 'number' && 'w-full text-end')"
  >
    <span aria-hidden="true">—</span>
    <span class="sr-only">No value</span>
  </span>

  <div
    v-else-if="isList"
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
      variant="secondary"
      :class="
        cn(
          'max-w-full',
          badge.tone && [
            TONES[badge.tone],
            'bg-(--tone)/12 text-[color-mix(in_oklab,var(--tone)_60%,var(--foreground))]',
          ],
        )
      "
    >
      <PaperclipIcon v-if="isFile" aria-hidden="true" />
      <component :is="badge.icon" v-else-if="badge.icon" aria-hidden="true" />
      <span
        v-else-if="badge.tone"
        aria-hidden="true"
        class="size-1.5 shrink-0 rounded-full bg-(--tone)"
      />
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

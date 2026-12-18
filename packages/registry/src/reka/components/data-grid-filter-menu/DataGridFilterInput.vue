<script setup lang="ts">
import { ChevronDown } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@sulaf/ui/components/ui/dropdown-menu";
import { Input } from "@sulaf/ui/components/ui/input";
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnBeforeUnmount, useDebounceFn } from "@vueuse/core";
import { computed } from "vue";

import { getLabel, getMeta, getOptions, getVariant, popupMotion } from "../data-grid";
import type { DataGridFilterValue } from "../data-grid";
import type { DataGridFilterInputProps } from "./types";

const props = defineProps<DataGridFilterInputProps>();
const filter = defineModel<DataGridFilterValue>({ required: true });

const variant = computed(() => getVariant(props.column));
const label = computed(() => getLabel(props.column));
const options = computed(() => getOptions(getMeta(props.column)));
const chosen = computed(() => (Array.isArray(filter.value.value) ? filter.value.value : []));
const summary = computed(() =>
  options.value
    .filter((option) => chosen.value.includes(option.value))
    .map((option) => option.label)
    .join(", "),
);

const type = computed(() => {
  if (variant.value === "number" || variant.value === "date") return variant.value;
  return "text";
});

// Typed text that the filter does not have yet. Both inputs share it, so neither drops the other.
let draft: Partial<DataGridFilterValue> | undefined;

// Runs after a delay, and at once when the user leaves an input.
function save() {
  if (!draft) return;
  filter.value = { ...filter.value, ...draft };
  draft = undefined;
}
// Filtering on every key press would move the rows while you type.
const saveSoon = useDebounceFn(save, 250);
// The menu can close before the delay ends.
tryOnBeforeUnmount(save);

function setValue(key: "value" | "endValue", text: string | number) {
  const isNumber = variant.value === "number" && text !== "";
  draft = { ...draft, [key]: isNumber ? Number(text) : text };
  void saveSoon();
}

function toggle(value: string) {
  const next = chosen.value.includes(value)
    ? chosen.value.filter((item) => item !== value)
    : [...chosen.value, value];
  filter.value = { ...filter.value, value: next };
}
</script>

<template>
  <DropdownMenu v-if="options.length">
    <DropdownMenuTrigger as-child>
      <Button
        variant="outline"
        size="sm"
        :aria-label="`Options of ${label}: ${summary || 'none'}`"
        class="min-w-0 flex-1 justify-between font-normal"
      >
        <span :class="cn('truncate', !summary && 'text-muted-foreground')">
          {{ summary || "Select..." }}
        </span>
        <ChevronDown class="opacity-50" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start" :class="popupMotion(disableAnimation)">
      <DropdownMenuCheckboxItem
        v-for="option in options"
        :key="option.value"
        :model-value="chosen.includes(option.value)"
        @select.prevent="toggle(option.value)"
      >
        {{ option.label }}
      </DropdownMenuCheckboxItem>
    </DropdownMenuContent>
  </DropdownMenu>

  <div v-else class="flex min-w-0 flex-1 gap-2" @change="save">
    <Input
      :type="type"
      :default-value="Array.isArray(filter.value) ? '' : filter.value"
      :aria-label="filter.operator === 'isBetween' ? `${label} from` : `Value of ${label}`"
      placeholder="Value"
      class="h-8"
      @update:model-value="setValue('value', $event)"
    />
    <Input
      v-if="filter.operator === 'isBetween'"
      :type="type"
      :default-value="filter.endValue"
      :aria-label="`${label} to`"
      placeholder="To"
      class="h-8"
      @update:model-value="setValue('endValue', $event)"
    />
  </div>
</template>

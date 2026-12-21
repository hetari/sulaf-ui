<script setup lang="ts">
import { Check } from "@lucide/vue";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@sulaf/ui/components/ui/command";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { computed, shallowRef } from "vue";

import DataGridPopoverEditor from "./DataGridPopoverEditor.vue";
import type { DataGridEditorEmits, DataGridEditorProps } from "./types";
import { useDataGridDraft } from "./useDataGridDraft";
import { getChosen, getLabel, getMeta, getOptions, getVariant } from "./values";

const props = defineProps<DataGridEditorProps>();
const emit = defineEmits<DataGridEditorEmits>();

const multiple = computed(() => getVariant(props.cell.column) === "multi-select");
const options = computed(() => getOptions(getMeta(props.cell.column)));
// Shallow, so your rows get a plain array and not a Vue proxy.
const chosen = shallowRef(getChosen(props.value));
const { save, cancel } = useDataGridDraft(emit, () =>
  multiple.value ? chosen.value : (chosen.value[0] ?? props.value),
);

function pick(value: string) {
  if (!multiple.value) {
    chosen.value = [value];
    return save();
  }
  chosen.value = chosen.value.includes(value)
    ? chosen.value.filter((item) => item !== value)
    : [...chosen.value, value];
}
</script>

<template>
  <DataGridPopoverEditor :label="getLabel(cell.column)" @close="save()" @cancel="cancel">
    <Command :multiple="multiple" :model-value="multiple ? chosen : chosen[0]">
      <CommandInput :aria-label="`Search ${getLabel(cell.column)}`" placeholder="Search..." />
      <ScrollArea
        class="flex max-h-60 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
      >
        <CommandList class="max-h-none">
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup>
            <CommandItem
              v-for="option in options"
              :key="option.value"
              :value="option.value"
              @select.prevent="pick(option.value)"
            >
              <component :is="option.icon" v-if="option.icon" aria-hidden="true" />
              {{ option.label }}
              <Check v-if="chosen.includes(option.value)" class="ms-auto" />
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </ScrollArea>
    </Command>
  </DataGridPopoverEditor>
</template>

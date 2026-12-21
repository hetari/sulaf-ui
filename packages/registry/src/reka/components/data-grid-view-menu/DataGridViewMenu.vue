<script setup lang="ts">
import { Check, EyeIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@sulaf/ui/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@sulaf/ui/components/ui/popover";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { getLabel, hasData, popupMotion } from "../data-grid";
import type { DataGridViewMenuProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DataGridViewMenuProps>(), {
  align: "end",
  sideOffset: 4,
});

const columns = computed(() =>
  props.grid.table.getAllLeafColumns().filter((column) => hasData(column) && column.getCanHide()),
);
const visible = computed(() =>
  columns.value.filter((column) => column.getIsVisible()).map((column) => column.id),
);
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <slot>
        <Button variant="outline" size="sm" :disabled="disabled"><EyeIcon /> View</Button>
      </slot>
    </PopoverTrigger>
    <PopoverContent
      aria-label="Show or hide columns"
      :align="align"
      :side="side"
      :side-offset="sideOffset"
      data-slot="data-grid-view-menu"
      v-bind="$attrs"
      :class="cn('w-52 p-0', popupMotion(disableAnimation), props.class)"
    >
      <Command multiple :model-value="visible">
        <CommandInput aria-label="Search columns" placeholder="Search columns..." />
        <ScrollArea
          class="flex max-h-72 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
        >
          <CommandList aria-label="Columns" class="max-h-none">
            <CommandEmpty>No columns found.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                v-for="column in columns"
                :key="column.id"
                :value="column.id"
                @select.prevent="column.toggleVisibility()"
              >
                <span class="truncate">{{ getLabel(column) }}</span>
                <Check v-if="column.getIsVisible()" class="ms-auto" />
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </ScrollArea>
      </Command>
    </PopoverContent>
  </Popover>
</template>

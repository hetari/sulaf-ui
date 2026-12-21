<script setup lang="ts">
import { Popover, PopoverAnchor, PopoverContent } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";

import { useDataGridContext } from "./context";
import { popupMotion } from "./motion";
import type { DataGridPopoverEditorProps } from "./types";

/** The popover that the long text, options, date and file editors open in. */
const props = defineProps<DataGridPopoverEditorProps>();
const emit = defineEmits<{ close: []; cancel: [] }>();

const { disableAnimation } = useDataGridContext();
</script>

<template>
  <Popover :open="true" @update:open="emit('close')">
    <PopoverAnchor as-child>
      <div class="ring-ring pointer-events-none absolute inset-0 z-20 ring-2 ring-inset" />
    </PopoverAnchor>
    <PopoverContent
      align="start"
      :aria-label="label"
      :class="cn('w-64 p-0', popupMotion(disableAnimation), props.class)"
      @escape-key-down.prevent="emit('cancel')"
      @close-auto-focus.prevent
    >
      <slot />
    </PopoverContent>
  </Popover>
</template>

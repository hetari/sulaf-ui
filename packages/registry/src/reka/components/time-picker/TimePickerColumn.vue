<script setup lang="ts">
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnMounted, usePreferredReducedMotion } from "@vueuse/core";
import {
  ListboxContent,
  ListboxItem,
  ListboxRoot,
  useForwardExpose,
  useForwardProps,
} from "reka-ui";
import { nextTick, watch } from "vue";

import type { TimePickerColumnEmits, TimePickerColumnProps } from "./types";

const props = defineProps<TimePickerColumnProps>();
const emits = defineEmits<TimePickerColumnEmits>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "items", "modelValue", "label"));

const { forwardRef, currentElement } = useForwardExpose();
const reducedMotion = usePreferredReducedMotion();

// Centers the selected item in the list. The first time it jumps, later it glides.
function scrollToSelected(smooth: boolean) {
  const item = currentElement.value?.querySelector<HTMLElement>("[data-state=checked]");
  const viewport = item?.closest<HTMLElement>("[data-slot=scroll-area-viewport]");
  if (!item || !viewport) return;
  const offset =
    item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop;
  viewport.scrollTo({
    top: offset - (viewport.clientHeight - item.offsetHeight) / 2,
    behavior: smooth && reducedMotion.value !== "reduce" ? "smooth" : "auto",
  });
}

tryOnMounted(() => nextTick(() => scrollToSelected(false)));
watch(
  () => props.modelValue,
  () => nextTick(() => scrollToSelected(true)),
);
</script>

<template>
  <ListboxRoot
    :ref="forwardRef"
    v-bind="forwarded"
    :model-value="props.modelValue"
    highlight-on-hover
    loop
    data-slot="time-picker-column"
    @update:model-value="emits('update:modelValue', $event as number | string)"
  >
    <ScrollArea :class="cn('h-56 w-16', props.class)">
      <ListboxContent
        data-slot="time-picker-column-list"
        :aria-label="props.label"
        class="flex flex-col gap-0.5 p-1 outline-hidden"
      >
        <ListboxItem
          v-for="item in props.items"
          :key="item.value"
          :value="item.value"
          :disabled="item.disabled"
          data-slot="time-picker-column-item"
          class="data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground flex h-8 w-full cursor-default items-center justify-center rounded-md text-sm tabular-nums outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50"
        >
          {{ item.label }}
        </ListboxItem>
      </ListboxContent>
    </ScrollArea>
  </ListboxRoot>
</template>

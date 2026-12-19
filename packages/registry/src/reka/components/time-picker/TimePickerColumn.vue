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

import { useTimePickerContext } from "./context";
import type { TimePickerColumnEmits, TimePickerColumnProps } from "./types";

const props = defineProps<TimePickerColumnProps>();
const emits = defineEmits<TimePickerColumnEmits>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "items", "modelValue", "label"));

const { forwardRef, currentElement } = useForwardExpose();
const reducedMotion = usePreferredReducedMotion();
// The column also works on its own, without a `TimePicker` around it.
const context = useTimePickerContext(null);

// Centers the selected item in the list. It jumps at first, and glides after a pick.
function scrollToSelected(smooth: boolean) {
  const item = currentElement.value?.querySelector<HTMLElement>("[data-state=checked]");
  const viewport = item?.closest<HTMLElement>("[data-slot=scroll-area-viewport]");
  if (!item || !viewport) return;
  const offset =
    item.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop;
  viewport.scrollTo({
    top: offset - (viewport.clientHeight - item.offsetHeight) / 2,
    behavior:
      smooth && !context?.disableAnimation && reducedMotion.value !== "reduce" ? "smooth" : "auto",
  });
}

tryOnMounted(() => nextTick(() => scrollToSelected(false)));
watch(
  () => props.modelValue,
  () =>
    nextTick(() => {
      // While the user types in the field, the list must keep up, so it jumps.
      const typing = document.activeElement?.matches("[data-slot=time-picker-segment]");
      scrollToSelected(!typing);
    }),
);
</script>

<template>
  <!-- `replace`: a second click on the picked item must not remove the time. -->
  <ListboxRoot
    :ref="forwardRef"
    v-bind="forwarded"
    :model-value="props.modelValue"
    highlight-on-hover
    selection-behavior="replace"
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
          class="data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground flex h-8 w-full cursor-default items-center justify-center rounded-sm text-sm tabular-nums outline-hidden select-none focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:pointer-events-none data-disabled:opacity-50"
        >
          {{ item.label }}
        </ListboxItem>
      </ListboxContent>
    </ScrollArea>
  </ListboxRoot>
</template>

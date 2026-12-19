<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnMounted, useMutationObserver } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { useSpeedDialRootContext } from "./context";
import type { SpeedDialContentProps, SpeedDialSide } from "./types";

const props = withDefaults(defineProps<SpeedDialContentProps>(), {
  offset: 8,
  gap: 8,
  stagger: 50,
  as: "div",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "offset", "gap", "stagger"));
const { forwardRef, currentElement } = useForwardExpose();

const root = useSpeedDialRootContext();

const placement: Record<SpeedDialSide, string> = {
  top: "bottom-full inset-e-0 mb-(--speed-dial-offset) flex-col-reverse items-end",
  bottom: "top-full inset-e-0 mt-(--speed-dial-offset) flex-col items-end",
  left: "inset-e-full top-0 me-(--speed-dial-offset) flex-row-reverse items-center",
  right: "inset-s-full top-0 ms-(--speed-dial-offset) flex-row items-center",
};

// Each action needs its position, to delay it in turn. Index 0 is the closest to the trigger.
function numberItems() {
  const items = Array.from(currentElement.value?.children ?? []) as HTMLElement[];
  items.forEach((item, index) => item.style.setProperty("--speed-dial-index", String(index)));
  currentElement.value?.style.setProperty("--speed-dial-count", String(items.length));
}
tryOnMounted(numberItems);
useMutationObserver(currentElement, numberItems, { childList: true });

const style = computed(() => ({
  "--speed-dial-offset": `${props.offset}px`,
  "--speed-dial-gap": `${props.gap}px`,
  "--speed-dial-stagger": `${props.stagger}ms`,
}));
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    :id="root.contentId"
    role="group"
    data-slot="speed-dial-content"
    :data-state="root.open ? 'open' : 'closed'"
    :data-side="root.side"
    :style="style"
    :class="
      cn(
        'absolute z-50 flex gap-(--speed-dial-gap) data-[state=closed]:pointer-events-none',
        placement[root.side],
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>

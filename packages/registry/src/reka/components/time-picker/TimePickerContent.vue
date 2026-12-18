<script setup lang="ts">
import { PopoverContent } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useDirection, useForwardPropsEmits } from "reka-ui";

import { useTimePickerContext } from "./context";
import type { TimePickerContentEmits, TimePickerContentProps } from "./types";

const props = withDefaults(defineProps<TimePickerContentProps>(), {
  align: "start",
  sideOffset: 4,
});
const emits = defineEmits<TimePickerContentEmits>();
const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

const context = useTimePickerContext();
const dir = useDirection();

defineSlots<{
  /** The lists, in the order to show them. */
  default?: () => any;
}>();

// When the list opened by focus, focus stays in the field, so the user can keep typing.
function keepFocus(event: Event) {
  if (context.openedViaFocus) event.preventDefault();
}

// With `openOnFocus`, a click or focus inside the field must not close the list.
function onInteractOutside(event: Event) {
  const original = (event as CustomEvent<{ originalEvent: Event }>).detail?.originalEvent;
  const target = (original?.target ?? event.target) as HTMLElement | null;
  if (context.openOnFocus && target?.closest?.(`[data-time-picker="${context.contentId}"]`)) {
    event.preventDefault();
  }
}

// Left and right move between the lists. Up, down and Enter belong to each list.
function onKeydown(event: KeyboardEvent) {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  const lists = [
    ...(event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>(
      "[data-slot=time-picker-column-list]",
    ),
  ];
  const index = lists.findIndex((list) => list.contains(event.target as Node));
  if (index === -1 || lists.length < 2) return;
  event.preventDefault();
  const forward = (event.key === "ArrowRight") !== (dir.value === "rtl");
  lists[(index + (forward ? 1 : -1) + lists.length) % lists.length]?.focus();
}
</script>

<template>
  <PopoverContent
    v-bind="forwarded"
    :id="context.contentId"
    data-slot="time-picker-content"
    aria-label="Select time"
    :class="
      cn(
        'flex w-auto gap-1 p-1',
        context.disableAnimation
          ? 'animate-none!'
          : [
              'animation-duration-200 data-[state=closed]:animation-duration-120 data-[state=closed]:pointer-events-none ease-[cubic-bezier(0.16,1,0.3,1)]',
              // Reduced motion keeps only the fade.
              'motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]! motion-reduce:[--tw-exit-scale:1]!',
            ],
        props.class,
      )
    "
    @open-auto-focus="keepFocus"
    @close-auto-focus="keepFocus"
    @interact-outside="onInteractOutside"
    @keydown="onKeydown"
  >
    <slot />
  </PopoverContent>
</template>

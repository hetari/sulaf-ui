<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTimePickerContext } from "./context";
import type { TimePickerClearProps } from "./types";
import { focusFirstPart } from "./utils";

const props = withDefaults(defineProps<TimePickerClearProps>(), {
  variant: "ghost",
  size: "icon-xs",
});
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useTimePickerContext();

defineSlots<{
  /** Content of the button. An X icon by default. */
  default?: () => any;
}>();

// The button goes away with the value, so focus moves to the field first.
function onClick(event: MouseEvent) {
  focusFirstPart((event.currentTarget as HTMLElement).closest("[data-time-picker]"));
  context.clear();
}
</script>

<template>
  <!-- The button brings its own `transition-all`, so these classes only set the timing. -->
  <Transition
    :css="!context.disableAnimation"
    enter-from-class="opacity-0 motion-safe:scale-90"
    enter-active-class="duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
    leave-active-class="pointer-events-none duration-140 ease-[cubic-bezier(0.16,1,0.3,1)]"
    leave-to-class="opacity-0 motion-safe:scale-90"
  >
    <Button
      v-if="(context.values.start || context.values.end) && !context.disabled && !context.readonly"
      v-bind="forwarded"
      type="button"
      aria-label="Clear time"
      data-slot="time-picker-clear"
      :class="props.class"
      @click="onClick"
    >
      <slot><XIcon /></slot>
    </Button>
  </Transition>
</template>

<script setup lang="ts">
import { ClockIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { PopoverTrigger } from "@sulaf/ui/components/ui/popover";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTimePickerContext } from "./context";
import type { TimePickerTriggerProps } from "./types";

const props = withDefaults(defineProps<TimePickerTriggerProps>(), {
  variant: "ghost",
  size: "icon-xs",
});
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useTimePickerContext();

defineSlots<{
  /** Content of the button. A clock icon by default. */
  default?: () => any;
}>();
</script>

<template>
  <PopoverTrigger as-child>
    <Button
      v-bind="forwarded"
      type="button"
      aria-label="Select time"
      data-slot="time-picker-trigger"
      :data-invalid="context.invalid ? '' : undefined"
      :disabled="context.disabled || context.readonly"
      :class="props.class"
    >
      <slot><ClockIcon /></slot>
    </Button>
  </PopoverTrigger>
</template>

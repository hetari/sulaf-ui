<script setup lang="ts">
import { Label } from "@sulaf/ui/components/ui/label";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTimePickerContext } from "./context";
import type { TimePickerLabelProps } from "./types";
import { focusFirstPart } from "./utils";

const props = defineProps<TimePickerLabelProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useTimePickerContext();

defineSlots<{
  /** Text of the label. */
  default?: () => any;
}>();

// The field has no single input, so a click on the label focuses the first part instead.
function onClick(event: MouseEvent) {
  if (context.disabled || context.readonly) return;
  focusFirstPart((event.currentTarget as HTMLElement).closest("[data-time-picker]"));
}
</script>

<template>
  <Label
    v-bind="forwarded"
    :id="context.labelId"
    data-slot="time-picker-label"
    :class="props.class"
    @click="onClick"
  >
    <slot />
  </Label>
</template>

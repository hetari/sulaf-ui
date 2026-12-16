<script setup lang="ts">
import { Label } from "@sulaf/ui/components/ui/label";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTimePickerContext } from "./context";
import type { TimePickerLabelProps } from "./types";

const props = defineProps<TimePickerLabelProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useTimePickerContext();

// The field has no single input, so a click on the label focuses the first part instead.
function onClick(event: MouseEvent) {
  if (context.disabled || context.readonly) return;
  const root = (event.currentTarget as HTMLElement).closest(`[data-time-picker]`);
  root
    ?.querySelector<HTMLElement>(
      "[data-reka-time-field-segment]:not([data-reka-time-field-segment=literal])",
    )
    ?.focus();
}
</script>

<template>
  <Label
    v-bind="forwarded"
    :id="context.labelId"
    data-slot="time-picker-label"
    :class="cn(props.class)"
    @click="onClick"
  >
    <slot />
  </Label>
</template>

<script setup lang="ts">
import { ClockIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { PopoverTrigger } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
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
</script>

<template>
  <PopoverTrigger as-child>
    <Button
      v-bind="forwarded"
      :id="context.triggerId"
      type="button"
      aria-label="Select time"
      data-slot="time-picker-trigger"
      :data-invalid="context.invalid ? '' : undefined"
      :disabled="context.disabled || context.readonly"
      :class="cn(props.class)"
    >
      <slot><ClockIcon /></slot>
    </Button>
  </PopoverTrigger>
</template>

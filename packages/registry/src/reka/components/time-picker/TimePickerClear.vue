<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useTimePickerContext } from "./context";
import type { TimePickerClearProps } from "./types";

const props = withDefaults(defineProps<TimePickerClearProps>(), {
  variant: "ghost",
  size: "icon-xs",
});
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useTimePickerContext();
</script>

<template>
  <Button
    v-if="context.value && !context.disabled && !context.readonly"
    v-bind="forwarded"
    type="button"
    aria-label="Clear time"
    data-slot="time-picker-clear"
    :class="cn(props.class)"
    @click="context.setValue('')"
  >
    <slot><XIcon /></slot>
  </Button>
</template>

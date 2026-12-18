<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useSpeedDialRootContext } from "./context";
import type { SpeedDialTriggerProps } from "./types";

const props = withDefaults(defineProps<SpeedDialTriggerProps>(), {
  size: "icon-lg",
  disabled: undefined,
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const root = useSpeedDialRootContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="speed-dial-trigger"
    :data-state="root.open ? 'open' : 'closed'"
    :aria-expanded="root.open"
    :aria-controls="root.contentId"
    :disabled="props.disabled ?? root.disabled"
    :class="cn('rounded-full shadow-lg motion-safe:active:scale-[0.97]', props.class)"
    @click="root.setOpen(!root.open)"
  >
    <slot :open="root.open" />
  </Button>
</template>

<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { useSpeedDialItemContext, useSpeedDialRootContext } from "./context";
import type { SpeedDialActionEmits, SpeedDialActionProps } from "./types";

const props = withDefaults(defineProps<SpeedDialActionProps>(), {
  variant: "outline",
  size: "icon-lg",
  disabled: undefined,
});
const emits = defineEmits<SpeedDialActionEmits>();
const forwarded = useForwardProps(reactiveOmit(props, "class", "disabled"));

const root = useSpeedDialRootContext();
const item = useSpeedDialItemContext();

function onClick(event: MouseEvent) {
  emits("select", event);
  if (!event.defaultPrevented) root.setOpen(false);
}
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="speed-dial-action"
    :disabled="props.disabled ?? root.disabled"
    :aria-labelledby="item.hasLabel ? item.labelId : undefined"
    :class="
      cn(
        'shrink-0 rounded-full bg-accent shadow-md ring-[0.5px] ring-foreground/10 motion-safe:active:scale-[0.97]',
        props.class,
      )
    "
    @click="onClick"
  >
    <slot />
  </Button>
</template>

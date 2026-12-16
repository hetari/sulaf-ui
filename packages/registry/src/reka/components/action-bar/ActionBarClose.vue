<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";

import type { ActionBarCloseProps } from "./types";
import { useActionBar } from "./useActionBar";

const props = withDefaults(defineProps<ActionBarCloseProps>(), {
  variant: "ghost",
  size: "icon-xs",
});
const forwarded = reactiveOmit(props, "class");
const { close } = useActionBar();

function onClick(event: MouseEvent) {
  if (!event.defaultPrevented) close();
}
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="action-bar-close"
    aria-label="Close"
    :class="cn(props.class)"
    @click="onClick"
  >
    <slot><X /></slot>
  </Button>
</template>

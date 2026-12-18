<script setup lang="ts">
import { DialogTrigger } from "reka-ui";

import { useFloatingPanel } from "./context";
import type { FloatingPanelTriggerProps } from "./types";

const props = defineProps<FloatingPanelTriggerProps>();
const { persisted } = useFloatingPanel();

// The outlet cannot reach this element through Reka, so it is kept for the focus return.
function remember(event: MouseEvent) {
  if (persisted) persisted.panel.trigger = event.currentTarget as HTMLElement;
}
</script>

<template>
  <DialogTrigger v-bind="props" data-slot="floating-panel-trigger" @click="remember">
    <slot />
  </DialogTrigger>
</template>

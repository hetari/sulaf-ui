<script setup lang="ts">
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";

import { useFloatingPanel } from "./context";
import type { FloatingPanelBodyProps } from "./types";

const props = defineProps<FloatingPanelBodyProps>();
const { stage, disableAnimation } = useFloatingPanel();
</script>

<template>
  <!-- Stays mounted when minimized, so its state is kept. -->
  <ScrollArea
    data-slot="floating-panel-body"
    :inert="stage === 'minimized'"
    :class="
      cn(
        'min-h-0 flex-1',
        stage === 'minimized' && 'opacity-0',
        // Fades while the panel collapses and grows.
        !disableAnimation && 'motion-safe:transition-opacity motion-safe:duration-200',
      )
    "
  >
    <div :class="cn('px-4 pt-1 pb-4 text-sm', props.class)">
      <slot />
    </div>
  </ScrollArea>
</template>

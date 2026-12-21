<script setup lang="ts">
import { ChevronUp, Minus } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";

import { useFloatingPanel } from "./context";
import type { FloatingPanelButtonProps } from "./types";

const props = withDefaults(defineProps<FloatingPanelButtonProps>(), {
  variant: "ghost",
  size: "icon-sm",
});
const { stage, setStage } = useFloatingPanel();
</script>

<template>
  <Button
    type="button"
    data-slot="floating-panel-minimize"
    :variant="props.variant"
    :size="props.size"
    :aria-label="stage === 'minimized' ? 'Restore' : 'Minimize'"
    :class="cn('pointer-coarse:size-11', props.class)"
    @click="setStage(stage === 'minimized' ? 'default' : 'minimized')"
  >
    <slot :stage="stage">
      <ChevronUp v-if="stage === 'minimized'" />
      <Minus v-else />
    </slot>
  </Button>
</template>

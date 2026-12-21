<script setup lang="ts">
import { MaximizeIcon, MinimizeIcon } from "@lucide/vue";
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
    data-slot="floating-panel-maximize"
    :variant="props.variant"
    :size="props.size"
    :aria-label="stage === 'maximized' ? 'Restore' : 'Maximize'"
    :class="cn('pointer-coarse:size-11', props.class)"
    @click="setStage(stage === 'maximized' ? 'default' : 'maximized')"
  >
    <slot :stage="stage">
      <MinimizeIcon v-if="stage === 'maximized'" />
      <MaximizeIcon v-else />
    </slot>
  </Button>
</template>

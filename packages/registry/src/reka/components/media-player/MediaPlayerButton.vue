<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import type { HTMLAttributes } from "vue";

import { injectMediaPlayerContext } from "./context";
import { popupMotion } from "./motion";

defineOptions({ inheritAttrs: false });

// The one icon button that every control of the player is built on.
const props = defineProps<{
  label: string;
  disabled?: boolean;
  pressed?: boolean;
  class?: HTMLAttributes["class"];
}>();
const player = injectMediaPlayerContext();
</script>

<template>
  <Tooltip>
    <TooltipTrigger as-child>
      <Button
        v-bind="$attrs"
        type="button"
        variant="ghost"
        size="icon-sm"
        :disabled="disabled"
        :aria-label="label"
        :aria-pressed="pressed"
        :class="cn('shrink-0 aria-pressed:bg-accent aria-pressed:text-primary', props.class)"
      >
        <slot />
      </Button>
    </TooltipTrigger>
    <TooltipContent
      side="top"
      :side-offset="8"
      :class="
        cn(
          'origin-(--reka-tooltip-content-transform-origin)',
          popupMotion(player.disableAnimation.value),
        )
      "
    >
      {{ label }}
    </TooltipContent>
  </Tooltip>
</template>

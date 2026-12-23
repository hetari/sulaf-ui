<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";

import { injectVideoPlayerContext } from "./context";
import { popupMotion } from "./motion";
import type { VideoPlayerButtonProps } from "./types";

defineOptions({ inheritAttrs: false });

// The one icon button that every control of the player is built on. Other props of `Button`, such
// as `as` and `asChild`, and listeners fall through to it.
const props = defineProps<
  Pick<VideoPlayerButtonProps, "disabled" | "variant" | "size" | "class"> & {
    label: string;
    pressed?: boolean;
    /** The built-in key of this button, for `aria-keyshortcuts`. */
    shortcut?: string;
  }
>();
const player = injectVideoPlayerContext();
</script>

<template>
  <Tooltip>
    <TooltipTrigger as-child>
      <Button
        v-bind="$attrs"
        type="button"
        :variant="variant ?? 'ghost'"
        :size="size ?? 'icon-sm'"
        :disabled="disabled"
        :aria-label="label"
        :aria-pressed="pressed"
        :aria-keyshortcuts="player.hotkeys.value ? shortcut : undefined"
        :class="
          cn(
            'shrink-0 pointer-coarse:size-11 aria-pressed:bg-accent aria-pressed:text-primary',
            props.class,
          )
        "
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

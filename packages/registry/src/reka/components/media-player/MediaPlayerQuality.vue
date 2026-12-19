<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@sulaf/ui/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import { ref } from "vue";

import { injectMediaPlayerContext } from "./context";
import { popupMotion } from "./motion";
import type { MediaPlayerQualityProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerQualityProps>(), { label: "Quality" });
const player = injectMediaPlayerContext();
const open = ref(false);

// Keep the controls on screen while the menu is open.
player.lockControls(open);
</script>

<template>
  <!-- Shown only when the source offers more than one quality, like an HLS stream. -->
  <DropdownMenu v-if="player.qualities.value.length > 1" v-model:open="open">
    <Tooltip>
      <TooltipTrigger as-child>
        <DropdownMenuTrigger as-child>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            :aria-label="`${props.label}: ${player.qualityLabel.value}`"
            data-slot="media-player-quality"
            :class="cn('shrink-0 px-2 text-xs tabular-nums', props.class)"
          >
            {{ player.qualityLabel.value }}
          </Button>
        </DropdownMenuTrigger>
      </TooltipTrigger>
      <TooltipContent
        v-if="!open"
        side="top"
        :side-offset="8"
        :class="
          cn(
            'origin-(--reka-tooltip-content-transform-origin)',
            popupMotion(player.disableAnimation.value),
          )
        "
      >
        {{ props.label }}
      </TooltipContent>
    </Tooltip>
    <DropdownMenuContent
      align="end"
      side="top"
      :class="cn('min-w-32', popupMotion(player.disableAnimation.value))"
    >
      <DropdownMenuRadioGroup
        :model-value="player.quality.value"
        @update:model-value="(id) => player.setQuality(String(id))"
      >
        <DropdownMenuRadioItem value="auto">
          Auto
          <span
            v-if="player.quality.value === 'auto' && player.activeRendition.value?.height"
            class="text-muted-foreground ms-auto text-xs tabular-nums"
          >
            {{ player.activeRendition.value.height }}p
          </span>
        </DropdownMenuRadioItem>
        <DropdownMenuRadioItem
          v-for="quality in player.qualities.value"
          :key="quality.id"
          :value="quality.id"
        >
          {{ quality.height }}p
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

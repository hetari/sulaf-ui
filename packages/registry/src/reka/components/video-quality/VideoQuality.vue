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
import { reactiveOmit } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { computed } from "vue";

import { injectVideoPlayerContext, popupMotion } from "../video-player";
import type { VideoPlayerMenuEmits } from "../video-player";
import type { VideoQualityProps } from "./types";

// `class` and listeners have their own places, so nothing falls through to the menu root.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<VideoQualityProps>(), {
  label: "Quality",
  modal: true,
});
const emit = defineEmits<VideoPlayerMenuEmits>();
// Everything that is not of the root or the button goes to the menu content.
const content = useForwardPropsEmits(
  reactiveOmit(
    props,
    "open",
    "defaultOpen",
    "modal",
    "dir",
    "class",
    "label",
    "disabled",
    "variant",
    "size",
  ),
  emit,
);
const player = injectVideoPlayerContext();

// `v-model:open` works with and without a parent that holds the value.
const model = defineModel<boolean | undefined>("open", { default: undefined });
const open = computed({
  get: () => model.value ?? props.defaultOpen ?? false,
  set: (value) => (model.value = value),
});

// Keep the controls on screen while the menu is open.
player.lockControls(open);
</script>

<template>
  <!-- Shown only when the source offers more than one quality, like an HLS stream. -->
  <DropdownMenu
    v-if="player.qualities.value.length > 1"
    v-model:open="open"
    :modal="modal"
    :dir="dir"
  >
    <Tooltip>
      <TooltipTrigger as-child>
        <DropdownMenuTrigger as-child>
          <Button
            v-bind="$attrs"
            type="button"
            :variant="props.variant ?? 'ghost'"
            :size="props.size ?? 'sm'"
            :disabled="props.disabled"
            :aria-label="`${props.label}: ${player.qualityLabel.value}`"
            data-slot="video-quality"
            :class="cn('shrink-0 px-2 text-xs tabular-nums pointer-coarse:h-11', props.class)"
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
      v-bind="content"
      :align="content.align ?? 'end'"
      :side="content.side ?? 'top'"
      :class="
        cn(
          'min-w-32 pointer-coarse:[&_[role^=menuitem]]:min-h-11',
          popupMotion(player.disableAnimation.value),
        )
      "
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

<script setup lang="ts">
import { SettingsIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@sulaf/ui/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { computed } from "vue";

import { RATES } from "./chapters";
import { injectVideoPlayerContext } from "./context";
import { popupMotion } from "./motion";
import type { VideoPlayerMenuEmits, VideoPlayerSettingsProps } from "./types";

// `class` and listeners have their own places, so nothing falls through to the menu root.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<VideoPlayerSettingsProps>(), {
  label: "Settings",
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
    "speeds",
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

const speeds = computed(() => props.speeds ?? RATES);
const captions = computed(() =>
  player.textTracks.value.filter(
    (track) => track.kind === "captions" || track.kind === "subtitles",
  ),
);
const activeCaption = computed(
  () => captions.value.find((track) => track.mode === "showing")?.id ?? "off",
);
const qualities = player.qualities;
const activeQuality = player.quality;
</script>

<template>
  <DropdownMenu v-model:open="open" :modal="modal" :dir="dir">
    <Tooltip>
      <TooltipTrigger as-child>
        <DropdownMenuTrigger as-child>
          <Button
            v-bind="$attrs"
            type="button"
            :variant="props.variant ?? 'ghost'"
            :size="props.size ?? 'icon-sm'"
            :disabled="props.disabled"
            :aria-label="label"
            data-slot="video-player-settings"
            :class="cn('shrink-0 pointer-coarse:size-11', props.class)"
          >
            <SettingsIcon
              :class="
                !player.disableAnimation.value && [
                  'motion-safe:transition-[rotate] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
                  open && 'motion-safe:rotate-60',
                ]
              "
            />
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
        {{ label }}
      </TooltipContent>
    </Tooltip>
    <DropdownMenuContent
      v-bind="content"
      :align="content.align ?? 'end'"
      :side="content.side ?? 'top'"
      :class="
        cn(
          'min-w-44 pointer-coarse:[&_[role^=menuitem]]:min-h-11',
          popupMotion(player.disableAnimation.value),
        )
      "
    >
      <DropdownMenuSub v-if="speeds.length">
        <DropdownMenuSubTrigger>
          Speed
          <span class="text-muted-foreground ms-auto tabular-nums"
            >{{ player.playbackRate.value }}×</span
          >
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent
          :class="
            cn(
              'pointer-coarse:[&_[role^=menuitem]]:min-h-11',
              popupMotion(player.disableAnimation.value),
            )
          "
        >
          <DropdownMenuRadioGroup
            :model-value="String(player.playbackRate.value)"
            @update:model-value="(rate) => player.run((s) => s.setPlaybackRate(Number(rate)))"
          >
            <DropdownMenuRadioItem v-for="speed in speeds" :key="speed" :value="String(speed)">
              {{ speed === 1 ? "Normal" : `${speed}×` }}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>

      <DropdownMenuSub v-if="qualities.length > 1">
        <DropdownMenuSubTrigger>
          Quality
          <span class="text-muted-foreground ms-auto tabular-nums">{{
            player.qualityLabel.value
          }}</span>
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent
          :class="
            cn(
              'pointer-coarse:[&_[role^=menuitem]]:min-h-11',
              popupMotion(player.disableAnimation.value),
            )
          "
        >
          <DropdownMenuRadioGroup
            :model-value="activeQuality"
            @update:model-value="(id) => player.setQuality(String(id))"
          >
            <DropdownMenuRadioItem value="auto">Auto</DropdownMenuRadioItem>
            <DropdownMenuRadioItem
              v-for="rendition in qualities"
              :key="rendition.id"
              :value="rendition.id"
            >
              {{ rendition.height }}p
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>

      <DropdownMenuSub v-if="captions.length">
        <DropdownMenuSubTrigger>
          Captions
          <span class="text-muted-foreground ms-auto">{{
            activeCaption === "off" ? "Off" : "On"
          }}</span>
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent
          :class="
            cn(
              'pointer-coarse:[&_[role^=menuitem]]:min-h-11',
              popupMotion(player.disableAnimation.value),
            )
          "
        >
          <DropdownMenuRadioGroup
            :model-value="activeCaption"
            @update:model-value="
              (id) => player.run((s) => s.selectSubtitlesTrack(id === 'off' ? null : String(id)))
            "
          >
            <DropdownMenuRadioItem value="off">Off</DropdownMenuRadioItem>
            <DropdownMenuRadioItem v-for="track in captions" :key="track.id" :value="track.id">
              {{ track.label || track.language }}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

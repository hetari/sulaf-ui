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
import { computed, ref } from "vue";

import { injectMediaPlayerContext } from "./context";
import { popupMotion } from "./motion";
import type { MediaPlayerSettingsProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerSettingsProps>(), { label: "Settings" });
const player = injectMediaPlayerContext();

const open = ref(false);

// Keep the controls on screen while the menu is open.
player.lockControls(open);

const speeds = computed(() => props.speeds ?? [...player.playbackRates.value]);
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
  <DropdownMenu v-model:open="open">
    <Tooltip>
      <TooltipTrigger as-child>
        <DropdownMenuTrigger as-child>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            :aria-label="label"
            data-slot="media-player-settings"
            :class="cn('shrink-0', props.class)"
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
      align="end"
      side="top"
      :class="cn('min-w-44', popupMotion(player.disableAnimation.value))"
    >
      <DropdownMenuSub v-if="speeds.length">
        <DropdownMenuSubTrigger>
          Speed
          <span class="text-muted-foreground ms-auto tabular-nums"
            >{{ player.playbackRate.value }}x</span
          >
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent :class="popupMotion(player.disableAnimation.value)">
          <DropdownMenuRadioGroup
            :model-value="String(player.playbackRate.value)"
            @update:model-value="(rate) => player.run((s) => s.setPlaybackRate(Number(rate)))"
          >
            <DropdownMenuRadioItem v-for="speed in speeds" :key="speed" :value="String(speed)">
              {{ speed === 1 ? "Normal" : `${speed}x` }}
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
        <DropdownMenuSubContent :class="popupMotion(player.disableAnimation.value)">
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
        <DropdownMenuSubContent :class="popupMotion(player.disableAnimation.value)">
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

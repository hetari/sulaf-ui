<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@sulaf/ui/components/ui/dropdown-menu";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { computed } from "vue";

import { chapterAt, formatTime, injectVideoPlayerContext, popupMotion } from "../video-player";
import type { VideoPlayerMenuEmits } from "../video-player";
import type { VideoChaptersProps } from "./types";

// `class` and listeners have their own places, so nothing falls through to the menu root.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<VideoChaptersProps>(), {
  label: "Chapters",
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

const current = computed(() => chapterAt(player.chapters.value, player.currentTime.value));
const title = computed(() => player.chapters.value[current.value]?.text ?? props.label);

function seek(index: unknown) {
  const chapter = player.chapters.value[Number(index)];
  if (chapter) player.run((s) => s.seek(chapter.startTime));
}
</script>

<template>
  <!-- The current chapter, which opens the list. Shown only when the media has chapters. -->
  <DropdownMenu v-if="player.chapters.value.length" v-model:open="open" :modal="modal" :dir="dir">
    <DropdownMenuTrigger as-child>
      <Button
        v-bind="$attrs"
        type="button"
        :variant="props.variant ?? 'ghost'"
        :size="props.size ?? 'sm'"
        :disabled="props.disabled"
        :aria-label="`${props.label}: ${title}`"
        data-slot="video-chapters"
        :class="cn('min-w-0 shrink px-2 pointer-coarse:h-11', props.class)"
      >
        <span class="truncate">{{ title }}</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent
      v-bind="content"
      :align="content.align ?? 'start'"
      :side="content.side ?? 'top'"
      :class="
        cn(
          'max-w-(--reka-dropdown-menu-content-available-width) min-w-48 pointer-coarse:[&_[role^=menuitem]]:min-h-11',
          popupMotion(player.disableAnimation.value),
        )
      "
    >
      <ScrollArea
        class="[&>[data-slot=scroll-area-viewport]]:max-h-[min(16rem,calc(var(--reka-dropdown-menu-content-available-height)-0.5rem))]"
      >
        <DropdownMenuRadioGroup :model-value="String(current)" @update:model-value="seek">
          <DropdownMenuRadioItem
            v-for="(chapter, index) in player.chapters.value"
            :key="chapter.startTime"
            :value="String(index)"
          >
            <span class="min-w-0 truncate" :title="chapter.text">{{ chapter.text }}</span>
            <span class="text-muted-foreground ms-auto ps-4 text-xs tabular-nums">
              {{ formatTime(chapter.startTime) }}
            </span>
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </ScrollArea>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

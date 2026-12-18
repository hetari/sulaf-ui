<script setup lang="ts">
import { TooltipProvider } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, unrefElement, useEventListener, useTimeoutFn } from "@vueuse/core";
import { ConfigProvider, Primitive, useDirection, useForwardProps } from "reka-ui";
import { computed, toRef, useTemplateRef, watch } from "vue";

import { provideMediaPlayerContext } from "./context";
import type { MediaPlayerContext } from "./context";
import type { MediaPlayerEmits, MediaPlayerProps } from "./types";
import { useMediaHotkeys } from "./useMediaHotkeys";
import { useMediaPlayer } from "./useMediaPlayer";

const props = withDefaults(defineProps<MediaPlayerProps>(), {
  as: "media-container",
  label: "Media player",
  variant: "default",
  hotkeys: true,
});
const emit = defineEmits<MediaPlayerEmits>();

const forwarded = useForwardProps(
  reactiveOmit(props, "class", "dir", "label", "variant", "hotkeys", "disableAnimation"),
);
const direction = useDirection(toRef(props, "dir"));

const playerRef = useTemplateRef("playerEl");
const containerRef = useTemplateRef("containerEl");
const container = computed<HTMLElement | undefined>(
  () => unrefElement(containerRef) as HTMLElement | undefined,
);

const player: MediaPlayerContext = {
  ...useMediaPlayer(() => unrefElement(playerRef) as HTMLElement | undefined, container),
  disableAnimation: computed(() => props.disableAnimation),
};
provideMediaPlayerContext(player);
useMediaHotkeys(
  player,
  () => direction.value === "rtl",
  () => props.hotkeys,
);

watch(player.paused, (paused, before) => {
  if (before === undefined) return;
  if (paused) emit("pause");
  else emit("play");
});
watch(player.ended, (ended) => ended && emit("ended"));
watch(player.error, (error) => error && emit("error", error));
watch(player.fullscreen, (fullscreen) => emit("fullscreenChange", fullscreen));

// A click on the picture plays or pauses. A double click goes fullscreen.
const isSurface = (event: Event) => {
  const target = event.target as HTMLElement | null;
  return (
    Boolean(target) &&
    (target === container.value || Boolean(target?.closest("[data-slot='media-player-video']")))
  );
};
// A double click also sends a click first, so the click waits to see if a second one comes.
const { start: scheduleToggle, stop: cancelToggle } = useTimeoutFn(() => player.togglePlay(), 300, {
  immediate: false,
});
useEventListener(container, "click", (event) => {
  if (event.detail < 2 && isSurface(event)) scheduleToggle();
});
useEventListener(container, "dblclick", (event) => {
  if (!isSurface(event)) return;
  cancelToggle();
  player.toggleFullscreen();
});
</script>

<template>
  <!-- The player holds the state and has no box of its own. The container is the visible box. -->
  <Primitive ref="playerEl" as="video-player" class="contents">
    <ConfigProvider :dir="direction" :teleport-to="container">
      <TooltipProvider :delay-duration="300">
        <Primitive
          v-bind="forwarded"
          ref="containerEl"
          :dir="direction"
          :aria-label="label"
          role="region"
          tabindex="0"
          data-slot="media-player"
          :data-variant="variant"
          :data-paused="player.paused.value ? '' : undefined"
          :data-fullscreen="player.fullscreen.value ? '' : undefined"
          :data-controls-hidden="player.controlsVisible.value ? undefined : ''"
          :class="
            cn(
              'group/player bg-muted text-foreground focus-visible:ring-ring/50 relative isolate flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl outline-none select-none focus-visible:ring-3',
              'data-[fullscreen]:rounded-none data-[controls-hidden]:cursor-none',
              props.class,
            )
          "
        >
          <slot />
        </Primitive>
      </TooltipProvider>
    </ConfigProvider>
  </Primitive>
</template>

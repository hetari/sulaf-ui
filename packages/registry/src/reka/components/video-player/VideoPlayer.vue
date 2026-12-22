<script setup lang="ts">
import { TooltipProvider } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import {
  reactiveOmit,
  reactivePick,
  unrefElement,
  useEventListener,
  useTimeoutFn,
} from "@vueuse/core";
import {
  ConfigProvider,
  Primitive,
  injectConfigProviderContext,
  useDirection,
  useForwardProps,
} from "reka-ui";
import { computed, toRef, useTemplateRef, watch } from "vue";

import { provideVideoPlayerContext } from "./context";
import type { VideoPlayerContext } from "./context";
import type { VideoPlayerEmits, VideoPlayerProps } from "./types";
import { useVideoHotkeys } from "./useVideoHotkeys";
import { useVideoPlayer } from "./useVideoPlayer";
import VideoPlayerBigPlay from "./VideoPlayerBigPlay.vue";
import VideoPlayerCaptions from "./VideoPlayerCaptions.vue";
import VideoPlayerControls from "./VideoPlayerControls.vue";
import VideoPlayerError from "./VideoPlayerError.vue";
import VideoPlayerFeedback from "./VideoPlayerFeedback.vue";
import VideoPlayerFullscreen from "./VideoPlayerFullscreen.vue";
import VideoPlayerLoading from "./VideoPlayerLoading.vue";
import VideoPlayerPip from "./VideoPlayerPip.vue";
import VideoPlayerPlay from "./VideoPlayerPlay.vue";
import VideoPlayerSeek from "./VideoPlayerSeek.vue";
import VideoPlayerSettings from "./VideoPlayerSettings.vue";
import VideoPlayerTime from "./VideoPlayerTime.vue";
import VideoPlayerVideo from "./VideoPlayerVideo.vue";
import VideoPlayerVolume from "./VideoPlayerVolume.vue";

// Attributes and listeners go to the visible container, not to the boxless player element.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<VideoPlayerProps>(), {
  as: "media-container",
  label: "Video player",
  variant: "default",
  hotkeys: true,
  remember: "video-player",
  autoplay: undefined,
  loop: undefined,
  muted: undefined,
  playsinline: true,
});
const emit = defineEmits<VideoPlayerEmits>();

defineSlots<{
  /** The parts of the player. Without it, you get the video, overlays and a full control bar. */
  default?: () => unknown;
  /** `<track>` elements for the default layout: captions, chapters and preview frames. */
  tracks?: () => unknown;
}>();

const videoKeys = [
  "src",
  "source",
  "autoplay",
  "loop",
  "muted",
  "preload",
  "crossorigin",
  "kind",
  "poster",
  "placeholder",
  "playsinline",
] as const;
const video = reactivePick(props, ...videoKeys);

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    ...videoKeys,
    "class",
    "dir",
    "label",
    "variant",
    "hotkeys",
    "disableAnimation",
    "remember",
  ),
);
const direction = useDirection(toRef(props, "dir"));
// The inner `ConfigProvider` moves the portals into the player. The app settings stay.
const config = injectConfigProviderContext(null);

const playerRef = useTemplateRef("playerEl");
const containerRef = useTemplateRef("containerEl");
const container = computed<HTMLElement | undefined>(
  () => unrefElement(containerRef) as HTMLElement | undefined,
);

const player: VideoPlayerContext = {
  ...useVideoPlayer(
    () => unrefElement(playerRef) as HTMLElement | undefined,
    container,
    () => props.remember,
  ),
  disableAnimation: computed(() => props.disableAnimation),
  hotkeys: computed(() => props.hotkeys),
};
provideVideoPlayerContext(player);
useVideoHotkeys(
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

// A click on the picture plays or pauses, and a double click goes fullscreen. A tap only shows
// the controls, and a double tap on a side seeks 10 seconds.
const isSurface = (event: Event) => {
  const target = event.target as HTMLElement | null;
  return (
    Boolean(target) &&
    (target === container.value || Boolean(target?.closest("[data-slot='video-player-video']")))
  );
};
let touch = false;
useEventListener(container, "pointerdown", (event: PointerEvent) => {
  touch = event.pointerType === "touch";
});

function togglePlay() {
  player.notify({ type: "pulse", paused: !player.paused.value });
  player.togglePlay();
}
// A double click also sends a click first, so the click waits to see if a second one comes.
const { start: scheduleToggle, stop: cancelToggle } = useTimeoutFn(togglePlay, 300, {
  immediate: false,
});
useEventListener(container, "click", (event) => {
  if (!touch && event.detail < 2 && isSurface(event)) scheduleToggle();
});
useEventListener(container, "dblclick", (event: MouseEvent) => {
  if (!isSurface(event)) return;
  cancelToggle();
  if (!touch) return player.toggleFullscreen();

  const box = container.value!.getBoundingClientRect();
  const share = (event.clientX - box.left) / box.width;
  if (share > 1 / 3 && share < 2 / 3) return;
  const seconds = share < 0.5 ? -10 : 10;
  player.notify({ type: "seek", seconds });
  player.seekBy(seconds);
});
</script>

<template>
  <!-- The player holds the state and has no box of its own. The container is the visible box. -->
  <Primitive ref="playerEl" as="video-player" class="contents">
    <ConfigProvider
      :dir="direction"
      :locale="config?.locale?.value"
      :scroll-body="config?.scrollBody?.value"
      :nonce="config?.nonce?.value"
      :use-id="config?.useId"
      :translate="config?.translate"
      :teleport-to="container"
    >
      <TooltipProvider :delay-duration="300">
        <Primitive
          v-bind="{ ...$attrs, ...forwarded }"
          ref="containerEl"
          :dir="direction"
          :aria-label="label"
          role="region"
          tabindex="0"
          data-slot="video-player"
          :data-variant="variant"
          :data-paused="player.paused.value ? '' : undefined"
          :data-fullscreen="player.fullscreen.value ? '' : undefined"
          :data-controls-hidden="player.controlsVisible.value ? undefined : ''"
          :class="
            cn(
              'group/player bg-muted text-foreground focus-visible:ring-ring/50 relative isolate flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl outline-none select-none focus-visible:ring-3',
              'data-[fullscreen]:rounded-none data-[controls-hidden]:cursor-none has-focus-visible:cursor-auto',
              props.class,
            )
          "
        >
          <slot>
            <VideoPlayerVideo v-bind="video">
              <slot name="tracks" />
            </VideoPlayerVideo>
            <VideoPlayerBigPlay />
            <VideoPlayerLoading />
            <VideoPlayerError />
            <VideoPlayerFeedback />
            <VideoPlayerControls>
              <VideoPlayerSeek />
              <div class="flex flex-wrap items-center gap-1">
                <VideoPlayerPlay />
                <VideoPlayerVolume />
                <VideoPlayerTime class="@max-sm/controls:hidden" />
                <div class="ms-auto flex items-center gap-1">
                  <VideoPlayerCaptions />
                  <VideoPlayerSettings />
                  <VideoPlayerPip class="@max-sm/controls:hidden" />
                  <VideoPlayerFullscreen />
                </div>
              </div>
            </VideoPlayerControls>
          </slot>
        </Primitive>
      </TooltipProvider>
    </ConfigProvider>
  </Primitive>
</template>

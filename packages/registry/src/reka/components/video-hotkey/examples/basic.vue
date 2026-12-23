<script setup lang="ts">
import type {
  VideoPlayerStore,
  useVideoPlayer,
} from "@sulaf/registry/reka/components/video-player";

type Player = ReturnType<typeof useVideoPlayer>;
const restart = (player: Player) => player.run((s: VideoPlayerStore) => s.seek(0));
</script>

<template>
  <!-- `:hotkeys="false"` removes the built-in keys, so only the ones below work. -->
  <VideoPlayer class="max-w-2xl" label="Keyboard shortcuts" :hotkeys="false">
    <VideoPlayerVideo
      src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
      poster="https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2"
      muted
      playsinline
    />
    <VideoPlayerBigPlay />
    <VideoPlayerLoading />

    <VideoHotkey keys="Space" action="togglePaused" />
    <VideoHotkey keys="m" action="toggleMuted" />
    <VideoHotkey keys="f" action="toggleFullscreen" />
    <VideoHotkey keys="ArrowRight" action="seekStep" :value="5" />
    <VideoHotkey keys="ArrowLeft" action="seekStep" :value="-5" />
    <VideoHotkey keys="Shift+ArrowRight" action="seekStep" :value="30" />
    <VideoHotkey keys=">" action="speedUp" />
    <VideoHotkey keys="<" action="speedDown" />
    <!-- A function gets the whole player, so a key can do anything. -->
    <VideoHotkey keys="r" :action="restart" />

    <VideoPlayerConsumer v-slot="{ player }">
      <div
        class="bg-background/75 absolute inset-s-3 top-3 z-10 rounded-full px-2.5 py-1.5 text-xs tabular-nums backdrop-blur-md"
      >
        {{ player.playbackRate.value }}x · {{ player.muted.value ? "muted" : "sound" }} ·
        {{ Math.round(player.currentTime.value) }}s
      </div>
    </VideoPlayerConsumer>

    <VideoPlayerControls>
      <VideoPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <VideoPlayerPlay />
        <VideoPlayerTime />
        <div class="ms-auto"><VideoPlayerFullscreen /></div>
      </div>
    </VideoPlayerControls>
  </VideoPlayer>
</template>

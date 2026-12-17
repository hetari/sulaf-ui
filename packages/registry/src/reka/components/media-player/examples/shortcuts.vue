<script setup lang="ts">
import type {
  MediaPlayerStore,
  useMediaPlayer,
} from "@sulaf/registry/reka/components/media-player";

type Player = ReturnType<typeof useMediaPlayer>;
const restart = (player: Player) => player.run((s: MediaPlayerStore) => s.seek(0));
</script>

<template>
  <!-- `:hotkeys="false"` removes the built-in keys, so only the ones below work. -->
  <MediaPlayer class="max-w-2xl" label="Keyboard shortcuts" :hotkeys="false">
    <MediaPlayerVideo
      src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
      poster="https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2"
      muted
      playsinline
    />
    <MediaPlayerBigPlay />
    <MediaPlayerLoading />

    <MediaPlayerHotkey keys="Space" action="togglePaused" />
    <MediaPlayerHotkey keys="m" action="toggleMuted" />
    <MediaPlayerHotkey keys="f" action="toggleFullscreen" />
    <MediaPlayerHotkey keys="ArrowRight" action="seekStep" :value="5" />
    <MediaPlayerHotkey keys="ArrowLeft" action="seekStep" :value="-5" />
    <MediaPlayerHotkey keys="Shift+ArrowRight" action="seekStep" :value="30" />
    <MediaPlayerHotkey keys=">" action="speedUp" />
    <MediaPlayerHotkey keys="<" action="speedDown" />
    <!-- A function gets the whole player, so a key can do anything. -->
    <MediaPlayerHotkey keys="r" :action="restart" />

    <MediaPlayerConsumer v-slot="{ player }">
      <div
        class="bg-background/80 absolute start-3 top-3 z-10 rounded-lg border px-2.5 py-1.5 text-xs tabular-nums backdrop-blur-md"
      >
        {{ player.playbackRate.value }}x · {{ player.muted.value ? "muted" : "sound" }} ·
        {{ Math.round(player.currentTime.value) }}s
      </div>
    </MediaPlayerConsumer>

    <MediaPlayerControls>
      <MediaPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <MediaPlayerPlay />
        <MediaPlayerTime />
        <div class="ms-auto"><MediaPlayerFullscreen /></div>
      </div>
    </MediaPlayerControls>
  </MediaPlayer>
</template>

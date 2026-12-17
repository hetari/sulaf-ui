<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
</script>

<template>
  <MediaPlayer class="max-w-2xl" label="Quality selector">
    <MediaPlayerVideo
      src="https://stream.mux.com/lhnU49l1VGi3zrTAZhDm9LUUxSjpaPW9BL4jY25Kwo4.m3u8"
      :source="{
        src: 'https://stream.mux.com/lhnU49l1VGi3zrTAZhDm9LUUxSjpaPW9BL4jY25Kwo4.m3u8',
        maxAutoResolution: '720p',
      }"
      muted
      playsinline
      crossorigin="anonymous"
    />
    <MediaPlayerBigPlay />
    <MediaPlayerLoading />
    <MediaPlayerError />

    <!-- Live: the readout follows the player while you pick a level or the stream adapts. -->
    <MediaPlayerConsumer v-slot="{ player }">
      <div
        class="bg-background/80 absolute start-3 top-3 z-10 flex items-center gap-2 rounded-lg border p-1.5 text-xs backdrop-blur-md"
      >
        <span class="px-1 tabular-nums">
          {{ player.quality.value === "auto" ? "Auto" : "Locked" }}
          · {{ player.activeRendition.value?.height ?? "–" }}p ·
          {{ player.qualities.value.length }} levels
        </span>
        <Button
          size="xs"
          variant="outline"
          :disabled="player.qualities.value.length < 2"
          @click="player.setQuality(player.qualities.value.at(-1)!.id)"
        >
          Lowest
        </Button>
        <Button
          size="xs"
          variant="outline"
          :disabled="player.quality.value === 'auto'"
          @click="player.setQuality('auto')"
        >
          Auto
        </Button>
      </div>
    </MediaPlayerConsumer>

    <MediaPlayerControls>
      <MediaPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <MediaPlayerPlay />
        <MediaPlayerVolume />
        <MediaPlayerTime />
        <div class="ms-auto flex items-center gap-1">
          <MediaPlayerQuality />
          <MediaPlayerFullscreen />
        </div>
      </div>
    </MediaPlayerControls>
  </MediaPlayer>
</template>

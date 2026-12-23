<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
</script>

<template>
  <VideoPlayer class="max-w-2xl" label="Quality selector">
    <VideoPlayerVideo
      src="https://stream.mux.com/lhnU49l1VGi3zrTAZhDm9LUUxSjpaPW9BL4jY25Kwo4.m3u8"
      :source="{
        src: 'https://stream.mux.com/lhnU49l1VGi3zrTAZhDm9LUUxSjpaPW9BL4jY25Kwo4.m3u8',
        maxAutoResolution: '720p',
      }"
      muted
      playsinline
      crossorigin="anonymous"
    />
    <VideoPlayerBigPlay />
    <VideoPlayerLoading />
    <VideoPlayerError />

    <!-- The readout updates when you pick a level or the stream adapts. -->
    <VideoPlayerConsumer v-slot="{ player }">
      <div
        class="bg-background/75 absolute inset-s-3 top-3 z-10 flex items-center gap-2 rounded-xl p-1.5 text-xs backdrop-blur-md"
      >
        <span class="px-1 tabular-nums">
          {{ player.quality.value === "auto" ? "Auto" : "Locked" }}
          · {{ player.activeRendition.value?.height ?? "–" }}p ·
          {{ player.qualities.value.length }} levels
        </span>
        <Button
          class="pointer-coarse:h-11"
          size="xs"
          variant="outline"
          :disabled="player.qualities.value.length < 2"
          @click="player.setQuality(player.qualities.value.at(-1)!.id)"
        >
          Lowest
        </Button>
        <Button
          class="pointer-coarse:h-11"
          size="xs"
          variant="outline"
          :aria-disabled="player.quality.value === 'auto'"
          @click="player.setQuality('auto')"
        >
          Auto
        </Button>
      </div>
    </VideoPlayerConsumer>

    <VideoPlayerControls>
      <VideoPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <VideoPlayerPlay />
        <VideoPlayerVolume />
        <VideoPlayerTime />
        <div class="ms-auto flex items-center gap-1">
          <VideoQuality />
          <VideoPlayerFullscreen />
        </div>
      </div>
    </VideoPlayerControls>
  </VideoPlayer>
</template>

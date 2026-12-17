<script setup lang="ts">
import type { MediaPlayerStore } from "@sulaf/registry/reka/components/media-player";
import { Button } from "@sulaf/ui/components/ui/button";

// A data address needs no CORS. Use a real `.vtt` file and `crossorigin` for your own captions.
const vtt = `WEBVTT

00:00.000 --> 00:03.000
Captions turn on and off live.

00:03.000 --> 00:06.000
Pick a track in the settings menu.

00:06.000 --> 00:10.000
Press C while the player has focus.`;
const track = `data:text/vtt;charset=utf-8,${encodeURIComponent(vtt)}`;
</script>

<template>
  <MediaPlayer class="max-w-2xl" label="Captions">
    <MediaPlayerVideo
      src="https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4"
      poster="https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=2"
      muted
      autoplay
      loop
    >
      <track kind="captions" :src="track" srclang="en" label="English" default />
    </MediaPlayerVideo>
    <MediaPlayerLoading />

    <MediaPlayerConsumer v-slot="{ player }">
      <div
        class="bg-background/80 absolute start-3 top-3 z-10 flex items-center gap-2 rounded-lg border p-1.5 text-xs backdrop-blur-md"
      >
        <span class="px-1">Captions {{ player.subtitlesShowing.value ? "on" : "off" }}</span>
        <Button
          size="xs"
          variant="outline"
          @click="player.run((s: MediaPlayerStore) => s.toggleSubtitles())"
        >
          Toggle
        </Button>
      </div>
    </MediaPlayerConsumer>

    <MediaPlayerControls>
      <MediaPlayerSeek />
      <div class="flex flex-wrap items-center gap-1">
        <MediaPlayerPlay />
        <MediaPlayerTime />
        <div class="ms-auto flex items-center gap-1">
          <MediaPlayerCaptions />
          <MediaPlayerSettings />
          <MediaPlayerFullscreen />
        </div>
      </div>
    </MediaPlayerControls>
  </MediaPlayer>
</template>

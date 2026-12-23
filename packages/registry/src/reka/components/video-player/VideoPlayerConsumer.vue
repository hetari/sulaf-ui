<script setup lang="ts">
import { type VideoPlayerContext, injectVideoPlayerContext } from "./context";

defineSlots<{
  /** Your own UI, with the player context. */
  default(props: { player: VideoPlayerContext }): unknown;
}>();

const player = injectVideoPlayerContext();
</script>

<template>
  <!-- Gives the player context to the slot, so any template can read the state or run an action. -->
  <slot :player="player" />
</template>

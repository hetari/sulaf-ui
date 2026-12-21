<script setup lang="ts">
import { type MediaPlayerContext, injectMediaPlayerContext } from "./context";

defineSlots<{ default(props: { player: MediaPlayerContext }): unknown }>();

const player = injectMediaPlayerContext();
</script>

<template>
  <!-- Gives the player context to the slot, so any template can read the state or run an action. -->
  <slot :player="player" />
</template>

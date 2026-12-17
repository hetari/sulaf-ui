<script setup lang="ts">
import { useEventListener } from "@vueuse/core";

import { type MediaPlayerAction, runMediaAction } from "./actions";
import { type MediaPlayerContext, injectMediaPlayerContext } from "./context";

const props = defineProps<{
  /** The key, such as `m`, `Space`, `ArrowRight` or `Shift+ArrowRight`. */
  keys: string;
  /** A named action, or a function that gets the player. */
  action: MediaPlayerAction | ((player: MediaPlayerContext) => void);
  /** The step or percent for `seekStep`, `volumeStep` and `seekToPercent`. */
  value?: number;
}>();

const player = injectMediaPlayerContext();
const OWN_KEYS = 'input, textarea, select, [contenteditable], [role="slider"], [role^="menu"]';

function matches(event: KeyboardEvent) {
  const parts = props.keys.split("+").map((part) => part.trim().toLowerCase());
  const last = parts.pop();
  const key = last === "space" ? " " : last;
  return (
    event.key.toLowerCase() === key &&
    event.shiftKey === parts.includes("shift") &&
    event.ctrlKey === parts.includes("ctrl") &&
    event.altKey === parts.includes("alt") &&
    event.metaKey === parts.includes("meta")
  );
}

// Capture runs before the built-in keys, so your key wins over the default one.
useEventListener(
  player.container,
  "keydown",
  (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest(OWN_KEYS) || !matches(event)) return;
    event.preventDefault();
    if (typeof props.action === "function") props.action(player);
    else runMediaAction(player, props.action, props.value);
  },
  { capture: true },
);
</script>

<template>
  <!-- It has no output. It only listens for the key while focus is inside the player. -->
  <slot />
</template>

<script setup lang="ts">
import { useEventListener } from "@vueuse/core";

import { type VideoPlayerContext, injectVideoPlayerContext, runVideoAction } from "../video-player";
import type { VideoHotkeyProps } from "./types";

const props = defineProps<VideoHotkeyProps>();

defineSlots<{
  /** Nothing is needed here. The component has no output of its own. */
  default?: () => unknown;
}>();

const player = injectVideoPlayerContext();
const OWN_KEYS = 'input, textarea, select, [contenteditable], [role="slider"], [role^="menu"]';

function matches(event: KeyboardEvent) {
  // A trailing `+` is the key itself, as in `+` or `Shift++`.
  const text = props.keys.trim().toLowerCase();
  const plus = text.endsWith("+");
  const parts = (plus ? text.slice(0, -1) : text)
    .split("+")
    .map((part) => part.trim())
    .filter(Boolean);
  const last = plus ? "+" : parts.pop();
  const key = last === "space" ? " " : last;
  // A symbol such as `<` or `?` may need Shift to type, so Shift is not compared for one.
  // A symbol has no upper case, which tells it from a letter. Digits and Space are not symbols.
  const symbol =
    key?.length === 1 &&
    key !== " " &&
    key.toUpperCase() === key.toLowerCase() &&
    !(key >= "0" && key <= "9");
  return (
    event.key.toLowerCase() === key &&
    (symbol || event.shiftKey === parts.includes("shift")) &&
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
    // Space presses a focused button.
    if (event.key === " " && target?.closest('button, [role="button"]')) return;
    event.preventDefault();
    if (typeof props.action === "function") props.action(player);
    else runVideoAction(player, props.action, props.value);
  },
  { capture: true },
);
</script>

<template>
  <!-- It has no output. It only listens for the key while focus is inside the player. -->
  <slot />
</template>

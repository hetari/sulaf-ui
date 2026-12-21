import { useEventListener } from "@vueuse/core";
import { type MaybeRefOrGetter, computed, toValue } from "vue";

import type { MediaPlayerContext } from "./context";

/** Targets that already use a key themselves, such as a slider or a menu item. */
const OWN_KEYS = 'input, textarea, select, [contenteditable], [role="slider"], [role^="menu"]';
const BUTTON = 'button, [role="button"], a[href]';

/**
 * Keyboard shortcuts while focus is inside the player:
 * Space or K, arrows, J and L, M, F, C, 0 to 9, Home and End.
 */
export function useMediaHotkeys(
  player: MediaPlayerContext,
  rtl: MaybeRefOrGetter<boolean>,
  enabled: MaybeRefOrGetter<boolean> = true,
) {
  const reverse = computed(() => (toValue(rtl) ? -1 : 1));

  useEventListener(player.container, "keydown", (event: KeyboardEvent) => {
    if (
      !toValue(enabled) ||
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const target = event.target as HTMLElement | null;
    if (target?.closest(OWN_KEYS)) return;
    const onButton = Boolean(target?.closest(BUTTON));

    const key = event.key.toLowerCase();
    let handled = true;

    if (key === "k" || (key === " " && !onButton)) player.togglePlay();
    else if (key === "arrowleft") player.seekBy(-5 * reverse.value);
    else if (key === "arrowright") player.seekBy(5 * reverse.value);
    else if (key === "j") player.seekBy(-10);
    else if (key === "l") player.seekBy(10);
    else if (key === "arrowup") player.volumeBy(0.1);
    else if (key === "arrowdown") player.volumeBy(-0.1);
    else if (key === "m") player.toggleMuted();
    else if (key === "f") player.toggleFullscreen();
    else if (key === "c") player.run((s) => s.toggleSubtitles());
    else if (key === "home") player.run((s) => s.seek(0));
    else if (key === "end") player.run((s) => Number.isFinite(s.duration) && s.seek(s.duration));
    else if (key.length === 1 && key >= "0" && key <= "9") {
      player.run((s) => Number.isFinite(s.duration) && s.seek((s.duration * Number(key)) / 10));
    } else handled = false;

    if (handled) event.preventDefault();
  });
}

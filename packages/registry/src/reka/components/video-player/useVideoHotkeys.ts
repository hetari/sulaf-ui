import { useEventListener } from "@vueuse/core";
import { type MaybeRefOrGetter, computed, toValue } from "vue";

import { runVideoAction } from "./actions";
import { RATES } from "./chapters";
import type { VideoPlayerContext } from "./context";

/** Targets that already use a key themselves, such as a slider or a menu item. */
const OWN_KEYS = 'input, textarea, select, [contenteditable], [role="slider"], [role^="menu"]';
const BUTTON = 'button, [role="button"], a[href]';

/**
 * Keyboard shortcuts while focus is inside the player:
 * Space or K, arrows, J and L, M, F, C, I, < and >, comma and period, 0 to 9, Home and End.
 */
export function useVideoHotkeys(
  player: VideoPlayerContext,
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

    const hasCaptions = () =>
      player.textTracks.value.some(({ kind }) => kind === "captions" || kind === "subtitles");
    const toggle = () => {
      player.notify({ type: "pulse", paused: !player.paused.value });
      player.togglePlay();
    };
    const seek = (seconds: number) => {
      player.notify({ type: "seek", seconds });
      player.seekBy(seconds);
    };
    const volumeText = (level: number) =>
      level <= 0 ? "Muted" : `Volume ${Math.round(Math.min(level, 1) * 100)}%`;
    const volume = (step: number) => {
      const unmutes = step > 0 && player.muted.value;
      const level = unmutes ? Math.sqrt(player.volume.value) : player.level.value + step;
      player.notify({ type: "pill", text: volumeText(level) });
      player.volumeBy(step);
    };
    const rate = (step: 1 | -1) => {
      const current = player.playbackRate.value;
      const next =
        step > 0
          ? RATES.find((value) => value > current)
          : [...RATES].reverse().find((value) => value < current);
      player.notify({ type: "pill", text: `Speed ${next ?? current}×` });
      if (next !== undefined) player.run((s) => s.setPlaybackRate(next));
    };
    const frame = (step: 1 | -1) => player.seekBy(step / 30);

    if (key === "k" || (key === " " && !onButton)) toggle();
    else if (key === "arrowleft") seek(-5 * reverse.value);
    else if (key === "arrowright") seek(5 * reverse.value);
    else if (key === "j") seek(-10);
    else if (key === "l") seek(10);
    else if (key === "arrowup") volume(0.05);
    else if (key === "arrowdown") volume(-0.05);
    else if (key === "m") {
      const level = player.muted.value ? Math.max(Math.sqrt(player.volume.value), 0.1) : 0;
      player.notify({ type: "pill", text: volumeText(level) });
      player.toggleMuted();
    } else if (key === "f") player.toggleFullscreen();
    else if (key === "i" && player.pipAvailability.value === "available") {
      runVideoAction(player, "togglePictureInPicture");
    } else if (key === "c" && hasCaptions()) {
      const text = player.subtitlesShowing.value ? "Captions off" : "Captions on";
      player.notify({ type: "pill", text });
      player.run((s) => s.toggleSubtitles());
    } else if (key === ">") rate(1);
    else if (key === "<") rate(-1);
    else if (key === "." && player.paused.value) frame(1);
    else if (key === "," && player.paused.value) frame(-1);
    else if (key === "home") player.run((s) => s.seek(0));
    else if (key === "end") player.run((s) => Number.isFinite(s.duration) && s.seek(s.duration));
    else if (key.length === 1 && key >= "0" && key <= "9") {
      runVideoAction(player, "seekToPercent", Number(key) * 10);
    } else handled = false;

    if (handled) event.preventDefault();
  });
}

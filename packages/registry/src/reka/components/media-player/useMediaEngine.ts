import { type MaybeRefOrGetter, toValue, watch } from "vue";

import { loadMedia, loadPlayer } from "./source";
import type { MediaPlayerSource, MediaPlayerSourceKind } from "./types";

export type MediaElement = HTMLElement & { source?: MediaPlayerSource | null };

/**
 * Loads the Video.js engine a source needs, then sets the structured `source` on the media
 * element. It runs in the browser only. The engine loads first, so the element is already
 * defined when the object is set, and a property is never lost on an element that is not
 * upgraded yet. A plain file has no engine, so its `source` is ignored.
 */
export function useMediaEngine(
  element: MaybeRefOrGetter<MediaElement | null | undefined>,
  kind: MaybeRefOrGetter<MediaPlayerSourceKind>,
  source: MaybeRefOrGetter<MediaPlayerSource | undefined>,
) {
  watch(
    [() => toValue(element), () => toValue(kind), () => toValue(source)],
    async ([el, current, value]) => {
      if (!el || current === "file") return;
      // An engine defined before the player attaches too early, without the container.
      await loadPlayer();
      await loadMedia(current);
      if (value && el.isConnected) el.source = value;
    },
    { immediate: true },
  );
}

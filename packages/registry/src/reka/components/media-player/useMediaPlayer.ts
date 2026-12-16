import { tryOnMounted, tryOnScopeDispose, unrefElement } from "@vueuse/core";
import { type MaybeRefOrGetter, computed, shallowRef, toValue, watch } from "vue";

import type { MediaPlayerState, MediaPlayerStore } from "./types";

/**
 * Connects to the Video.js store of a `<video-player>` element and turns its state into refs.
 * The player files load in the browser only, so the first render works on the server.
 */
export function useMediaPlayer(
  playerEl: MaybeRefOrGetter<HTMLElement | undefined | null>,
  container: MaybeRefOrGetter<HTMLElement | undefined | null>,
) {
  const store = shallowRef<MediaPlayerStore | null>(null);
  const state = shallowRef<MediaPlayerState | null>(null);
  let unsubscribe: (() => void) | undefined;
  let disposed = false;

  tryOnMounted(async () => {
    await Promise.all([import("@videojs/html/video/player"), import("@videojs/html/ui/container")]);
    await customElements.whenDefined("video-player");
    const element = unrefElement(playerEl) as
      | (HTMLElement & { store?: MediaPlayerStore })
      | undefined;
    if (disposed || !element?.store) return;
    const current = element.store;
    store.value = current;
    state.value = current.state;
    unsubscribe = current.subscribe(() => {
      state.value = current.state;
    });
  });

  tryOnScopeDispose(() => {
    disposed = true;
    unsubscribe?.();
  });

  const pick = <K extends keyof MediaPlayerState>(key: K, fallback: MediaPlayerState[K]) =>
    computed(() => (state.value ? state.value[key] : fallback));

  const paused = pick("paused", true);
  const fullscreen = pick("isFullscreen", false);

  // Looping is kept here too, and set on the media element. The store may not report it at once.
  const stateLoop = pick("loop", false);
  const loopOn = shallowRef(false);
  watch(stateLoop, (value) => (loopOn.value = value), { immediate: true });
  const loop = computed(() => loopOn.value);

  /** Runs an action. A rejected `play()` (no gesture yet) is not an error here. */
  const run = (action: (current: MediaPlayerStore) => unknown) => {
    if (!store.value) return;
    const result = action(store.value);
    if (result instanceof Promise) result.catch(() => {});
  };

  const mediaElement = () =>
    toValue(container)?.querySelector<HTMLMediaElement>(
      "video, audio, hlsjs-video, youtube-video, vimeo-video",
    );

  /** Loads the source again after an error, and plays it. Dismissing the error is not enough. */
  const retry = () =>
    run((s) => {
      s.dismissError();
      mediaElement()?.load?.();
      return s.play();
    });

  const toggleLoop = () => {
    const next = !loopOn.value;
    loopOn.value = next;
    run((s) => s.setLoop(next));
    const media = mediaElement();
    if (media) media.loop = next;
  };
  const togglePlay = () => run((s) => (paused.value ? s.play() : s.pause()));
  const toggleMuted = () => run((s) => s.setMuted(!s.muted));
  const toggleFullscreen = () =>
    run((s) => (fullscreen.value ? s.exitFullscreen() : s.requestFullscreen()));
  const seekBy = (seconds: number) =>
    run((s) => {
      const end = s.duration > 0 ? s.duration : Number.POSITIVE_INFINITY;
      return s.seek(Math.min(Math.max(s.currentTime + seconds, 0), end));
    });
  const volumeBy = (step: number) =>
    run((s) => {
      if (step > 0 && s.muted) s.setMuted(false);
      s.setVolume(Math.min(Math.max(s.volume + step, 0), 1));
    });

  // Quality levels. Only streams like HLS list them, so a plain file has none.
  type Rendition = MediaPlayerState["videoRenditionList"][number];
  const renditions = pick("videoRenditionList", [] as Rendition[]);
  const activeRendition = pick("activeVideoRendition", null);
  const qualities = computed(() => {
    const byHeight = new Map<number, Rendition>();
    for (const rendition of renditions.value) {
      if (rendition.height && !byHeight.has(rendition.height))
        byHeight.set(rendition.height, rendition);
    }
    return [...byHeight.values()].sort((a, b) => (b.height ?? 0) - (a.height ?? 0));
  });
  /** `auto` while Video.js picks the level, otherwise the id of the level you chose. */
  const quality = computed(
    () => renditions.value.find((rendition: Rendition) => rendition.selected)?.id ?? "auto",
  );
  const setQuality = (id: string) => run((s) => s.selectVideoRendition(id));
  /** `Auto`, or the height of the level in use, such as `720p`. */
  const qualityLabel = computed(() => {
    const height = activeRendition.value?.height;
    if (quality.value === "auto") return "Auto";
    return height ? `${height}p` : "";
  });

  /** Keeps the controls on screen while `locked` is true, such as while a menu is open. */
  const lockControls = (locked: MaybeRefOrGetter<boolean>) =>
    // The store comes after the player files load, so it is watched too.
    watch(
      [store, () => toValue(locked)],
      ([current, isLocked], _before, onCleanup) => {
        if (!current || !isLocked) return;
        const release = current.requestControlsLock();
        onCleanup(() => release?.());
      },
      { immediate: true },
    );

  return {
    store,
    state,
    container: computed(() => toValue(container) ?? null),
    paused,
    ended: pick("ended", false),
    started: pick("started", false),
    waiting: pick("waiting", false),
    loop,
    currentTime: pick("currentTime", 0),
    duration: pick("duration", 0),
    buffered: pick("buffered", []),
    volume: pick("volume", 1),
    muted: pick("muted", false),
    volumeAvailability: pick("volumeAvailability", "unsupported"),
    fullscreen,
    fullscreenAvailability: pick("fullscreenAvailability", "unsupported"),
    pip: pick("isPictureInPicture", false),
    pipAvailability: pick("pictureInPictureAvailability", "unsupported"),
    controlsVisible: pick("controlsVisible", true),
    error: pick("error", null),
    playbackRate: pick("playbackRate", 1),
    playbackRates: pick("playbackRates", []),
    renditions,
    activeRendition,
    qualities,
    quality,
    setQuality,
    qualityLabel,
    lockControls,
    textTracks: pick("textTrackList", []),
    subtitlesShowing: pick("subtitlesShowing", false),
    run,
    retry,
    togglePlay,
    toggleLoop,
    toggleMuted,
    toggleFullscreen,
    seekBy,
    volumeBy,
  };
}

import { isClient, tryOnScopeDispose, useRafFn, watchImmediate } from "@vueuse/core";
import type { AudioInstance } from "audio";
import { type MaybeRefOrGetter, computed, ref, shallowRef, toValue, watch } from "vue";

import type { AudioRegion, AudioSource, AudioStatus, UseAudioOptions } from "./types";

/** Peaks per second of audio that `loadPeaks` reads. */
const PEAKS_PER_SECOND = 40;

// The players that are playing now, so one can pause the others.
const playing = new Set<() => void>();

/** Loads a file with Audio.js (`audio` on npm), and turns its decoder and playback into refs. */
export function useAudio(
  src: MaybeRefOrGetter<AudioSource | undefined>,
  options: UseAudioOptions = {},
) {
  const instance = shallowRef<AudioInstance | null>(null);
  const status = ref<AudioStatus>("idle");
  const isPlaying = ref(false);
  const currentTime = ref(0);
  const duration = ref(0);
  const peaks = shallowRef<Float32Array | null>(null);
  const loopRegion = shallowRef<AudioRegion | null>(null);
  const peaksFailed = ref(false);
  const loop = computed(() => Boolean(toValue(options.loop)));
  const rate = computed(() => toValue(options.rate) ?? 1);

  /** Stopped at the end. */
  const ended = computed(
    () => duration.value > 0 && !isPlaying.value && currentTime.value >= duration.value - 0.05,
  );

  // Loudness follows the log of the gain, so a straight slider would do its work at the bottom.
  function applyVolume(current: AudioInstance) {
    current.volume = (toValue(options.volume) ?? 1) ** 2;
    current.muted = toValue(options.muted) ?? false;
  }

  // The span or the loop changed while paused, so `resume()` would play the old one.
  let stale = true;
  let peaksWanted = false;
  let peaksFor: AudioInstance | null = null;

  const clock = useRafFn(
    () => {
      if (instance.value) currentTime.value = instance.value.currentTime;
    },
    { immediate: false },
  );

  function sync() {
    const current = instance.value;
    const next = Boolean(current?.playing && !current.paused);
    if (next) clock.resume();
    else clock.pause();
    if (next === isPlaying.value) return;
    isPlaying.value = next;
    if (next) {
      playing.add(pause);
      options.onPlay?.();
    } else {
      playing.delete(pause);
      options.onPause?.();
    }
  }

  /** Starts the span that holds `at`: the loop region, or the whole file. */
  function start(current: AudioInstance, at: number) {
    const region = loopRegion.value;
    const from = region && (at < region[0] || at >= region[1]) ? region[0] : at;
    const looping = Boolean(region) || loop.value;
    current.loop = looping;
    current.playbackRate = rate.value;
    // A loop repeats its span, so the span starts at the loop and then jumps to `from`.
    const spanStart = region ? region[0] : looping ? 0 : from;
    current.play({
      at: spanStart,
      duration: region ? region[1] - region[0] : undefined,
      loop: looping,
      rate: rate.value,
    });
    if (spanStart !== from) current.seek(from);
    currentTime.value = from;
    stale = false;
  }

  /** Plays from the current time, or from the start after the end. */
  function play() {
    const current = instance.value;
    if (!current || status.value !== "ready") return;
    if (toValue(options.exclusive) ?? true) {
      for (const other of playing) if (other !== pause) other();
    }
    // iOS mutes Web Audio with the ring switch unless the page says it plays media.
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
    if (current.playing && current.paused && !stale) current.resume();
    else start(current, currentTime.value >= duration.value - 0.05 ? 0 : currentTime.value);
    sync();
  }

  /** Pauses, and keeps the place. */
  function pause() {
    instance.value?.pause();
    sync();
  }

  /** Plays or pauses. */
  const toggle = () => (isPlaying.value ? pause() : play());

  /** Jumps to a time in seconds. */
  function seek(time: number) {
    const current = instance.value;
    if (!current) return;
    const next = Math.min(Math.max(time, 0), duration.value);
    const region = loopRegion.value;
    currentTime.value = next;
    // Playback stays inside its span, so a jump out of the loop waits there until you play.
    if (current.playing && !(region && (next < region[0] || next >= region[1]))) current.seek(next);
    else if (isPlaying.value) start(current, next);
    else {
      stale = true;
      current.currentTime = next;
    }
  }

  /** Jumps forward, or back with a negative number. */
  const seekBy = (seconds: number) => seek(currentTime.value + seconds);

  function respan() {
    const current = instance.value;
    if (current && isPlaying.value) start(current, currentTime.value);
    else stale = true;
  }

  watch([loopRegion, loop], respan);
  watch(rate, (value) => {
    if (instance.value) instance.value.playbackRate = value;
  });

  watch([() => toValue(options.volume), () => toValue(options.muted)], () => {
    if (instance.value) applyVolume(instance.value);
  });

  async function readPeaks(current: AudioInstance) {
    if (peaksFor === current) return;
    peaksFor = current;
    // One peak for each decoder block at most.
    const blocks = Math.ceil(current.length / 1024);
    const bins = Math.max(1, Math.min(blocks, Math.ceil(current.duration * PEAKS_PER_SECOND)));
    let stats;
    try {
      stats = await current.stat(["min", "max"], { bins });
    } catch {
      // The sound still plays, so only the waveform gives up.
      if (instance.value === current) peaksFailed.value = true;
      return;
    }
    const [min, max] = stats as [Float32Array, Float32Array];
    if (instance.value !== current) return;
    const values = max.map((value, i) => Math.max(Math.abs(value), Math.abs(min[i]!)) || 0);
    const top = values.reduce((a, b) => Math.max(a, b), 0) || 1;
    peaks.value = values.map((value) => value / top);
  }

  /** Reads the waveform of the file once it is decoded. The result lands in `peaks`. */
  function loadPeaks() {
    peaksWanted = true;
    if (instance.value && status.value === "ready") void readPeaks(instance.value);
  }

  function release() {
    const current = instance.value;
    instance.value = null;
    clock.pause();
    playing.delete(pause);
    isPlaying.value = false;
    peaks.value = null;
    peaksFailed.value = false;
    peaksFor = null;
    currentTime.value = 0;
    duration.value = 0;
    stale = true;
    current?.stop();
    current?.dispose();
  }

  let request = 0;

  async function load(source: AudioSource | undefined) {
    const id = ++request;
    release();
    if (!source) {
      status.value = "idle";
      return;
    }
    status.value = "loading";
    try {
      // Loaded here, so the decoder is not part of the server render or the first bundle.
      const { default: audio } = await import("audio");
      const input = source instanceof Blob ? await source.arrayBuffer() : source;
      if (id !== request) return;
      const next = audio(input);
      await next.ready;
      if (id !== request) {
        next.dispose();
        return;
      }
      next.on("play", sync).on("pause", sync);
      next.on("ended", () => {
        // `ended` also fires when playback stops by hand.
        if (instance.value !== next || !next.ended) return;
        currentTime.value = duration.value;
        next.pause();
        stale = true;
        sync();
        options.onEnded?.();
      });
      applyVolume(next);
      instance.value = next;
      duration.value = next.duration;
      status.value = "ready";
      options.onReady?.(next.duration);
      if (peaksWanted) void readPeaks(next);
    } catch (error) {
      if (id !== request) return;
      status.value = "error";
      options.onError?.(error instanceof Error ? error : new Error(String(error)));
    }
  }

  if (isClient) {
    watchImmediate(
      [() => toValue(src), () => toValue(options.enabled) ?? true],
      ([source, enabled]) => {
        if (enabled) void load(source);
      },
    );
  }

  tryOnScopeDispose(() => {
    request++;
    release();
  });

  return {
    /** The Audio.js instance, once the file is decoded. */
    instance,
    /** Where the load is. */
    status,
    /** Whether it plays now. */
    playing: isPlaying,
    ended,
    /** The place, in seconds. */
    currentTime,
    /** The length, in seconds. */
    duration,
    /** The waveform from 0 to 1, after `loadPeaks`. */
    peaks,
    /** Whether the waveform could not be read. */
    peaksFailed,
    /** The part that repeats, or `null`. */
    loopRegion,
    /** The speed, where `1` is normal. */
    rate,
    play,
    pause,
    toggle,
    seek,
    seekBy,
    loadPeaks,
  };
}

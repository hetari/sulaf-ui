import { createContext } from "reka-ui";
import type { Ref, ShallowRef } from "vue";

import type { AudioMarker } from "./types";
import type { useAudio } from "./useAudio";

/** What a part inside `AudioPlayer` can read and call. */
export type AudioPlayerContext = ReturnType<typeof useAudio> & {
  /** Name of the track. */
  title: Readonly<Ref<string | undefined>>;
  /** Cover image address. */
  cover: Readonly<Ref<string | undefined>>;
  /** Named points that the seek bar draws. `AudioChapters` fills it. */
  markers: ShallowRef<AudioMarker[]>;
  /** The speeds that `<` and `>` step through. `AudioPlayerSpeed` sets its list here. */
  speeds: ShallowRef<number[]>;
  /** Whether motion is turned off. */
  disableAnimation: Readonly<Ref<boolean>>;
  /** Sets the speed. */
  setRate: (rate: number) => void;
  /** The place of the volume slider, from 0 to 1. It stays while muted. */
  volume: Readonly<Ref<number>>;
  /** Whether the sound is off. */
  muted: Readonly<Ref<boolean>>;
  /** Sets the volume slider. `0` mutes. */
  setVolume: (level: number) => void;
  /** Turns the sound off, or back on. */
  toggleMute: () => void;
};

/** Gives a part inside `AudioPlayer` its state and controls. */
export const [injectAudioPlayerContext, provideAudioPlayerContext] =
  createContext<AudioPlayerContext>("AudioPlayer");

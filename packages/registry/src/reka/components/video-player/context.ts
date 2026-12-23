import { createContext } from "reka-ui";
import type { Ref } from "vue";

import type { useVideoPlayer } from "./useVideoPlayer";

/** The state and actions that every part of the player shares. */
export type VideoPlayerContext = ReturnType<typeof useVideoPlayer> & {
  disableAnimation: Readonly<Ref<boolean>>;
  /** Whether the built-in keys are on. */
  hotkeys: Readonly<Ref<boolean>>;
};

/** Reads the player inside `VideoPlayer`, for your own parts. */
export const [injectVideoPlayerContext, provideVideoPlayerContext] =
  createContext<VideoPlayerContext>("VideoPlayer");

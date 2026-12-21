import { createContext } from "reka-ui";
import type { Ref } from "vue";

import type { useMediaPlayer } from "./useMediaPlayer";

export type MediaPlayerContext = ReturnType<typeof useMediaPlayer> & {
  disableAnimation: Readonly<Ref<boolean>>;
};

export const [injectMediaPlayerContext, provideMediaPlayerContext] =
  createContext<MediaPlayerContext>("MediaPlayer");

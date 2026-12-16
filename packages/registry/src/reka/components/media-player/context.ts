import { createContext } from "reka-ui";

import type { useMediaPlayer } from "./useMediaPlayer";

export type MediaPlayerContext = ReturnType<typeof useMediaPlayer>;

export const [injectMediaPlayerContext, provideMediaPlayerContext] =
  createContext<MediaPlayerContext>("MediaPlayer");

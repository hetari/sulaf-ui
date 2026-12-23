import type { VideoPlayerAction, VideoPlayerContext } from "../video-player";

/** Props of `VideoHotkey`. */
export interface VideoHotkeyProps {
  /** The key, such as `m`, `Space`, `ArrowRight` or `Shift+ArrowRight`. */
  keys: string;
  /** A named action, or a function that gets the player. */
  action: VideoPlayerAction | ((player: VideoPlayerContext) => void);
  /** The step or percent for `seekStep`, `volumeStep` and `seekToPercent`. */
  value?: number;
}

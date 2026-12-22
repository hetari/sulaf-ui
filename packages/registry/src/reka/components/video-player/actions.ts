import { RATES } from "./chapters";
import type { VideoPlayerContext } from "./context";
import type { VideoPlayerAction } from "./types";

/** Runs a named action. `value` is the step in seconds, the volume step or the percent. */
export function runVideoAction(player: VideoPlayerContext, action: VideoPlayerAction, value = 0) {
  switch (action) {
    case "togglePaused":
      return player.togglePlay();
    case "toggleMuted":
      return player.toggleMuted();
    case "toggleFullscreen":
      return player.toggleFullscreen();
    case "toggleSubtitles":
      return player.run((s) => s.toggleSubtitles());
    case "togglePictureInPicture":
      return player.run((s) =>
        player.pip.value ? s.exitPictureInPicture() : s.requestPictureInPicture(),
      );
    case "seekStep":
      return player.seekBy(value);
    case "volumeStep":
      return player.volumeBy(value);
    case "seekToPercent":
      return player.run((s) => Number.isFinite(s.duration) && s.seek((s.duration * value) / 100));
    case "speedUp":
    case "speedDown":
      return player.run((s) => {
        const next =
          action === "speedUp"
            ? RATES.find((rate) => rate > s.playbackRate)
            : [...RATES].reverse().find((rate) => rate < s.playbackRate);
        if (next !== undefined) s.setPlaybackRate(next);
      });
  }
}

import type { MediaPlayerContext } from "./context";

/** The named actions a hotkey can run. They match the actions of the Video.js hotkey element. */
export type MediaPlayerAction =
  | "togglePaused"
  | "toggleMuted"
  | "toggleFullscreen"
  | "toggleSubtitles"
  | "togglePictureInPicture"
  | "seekStep"
  | "volumeStep"
  | "seekToPercent"
  | "speedUp"
  | "speedDown";

/** Runs a named action. `value` is the step in seconds, the volume step or the percent. */
export function runMediaAction(player: MediaPlayerContext, action: MediaPlayerAction, value = 0) {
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
        const rates = [...s.playbackRates];
        const index = rates.findIndex((rate) => rate >= s.playbackRate);
        const next =
          rates[Math.min(Math.max(index + (action === "speedUp" ? 1 : -1), 0), rates.length - 1)];
        if (next !== undefined) s.setPlaybackRate(next);
      });
  }
}

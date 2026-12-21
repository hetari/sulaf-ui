import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "media-player",
  title: "Media Player",
  categories: ["media"],
  description:
    "A video and audio player built on Video.js, with composable controls for files, HLS, YouTube and Vimeo.",
  // Video.js loads these engines itself, so no file imports them.
  dependencies: ["@videojs/hlsjs-video", "@videojs/youtube-video", "@videojs/vimeo-video"],
  meta: {
    docs: {
      anatomy: `<MediaPlayer>
  <MediaPlayerVideo />
  <MediaPlayerBigPlay />
  <MediaPlayerLoading />
  <MediaPlayerError />
  <MediaPlayerControls>
    <MediaPlayerSeek />
    <MediaPlayerPlay />
    <MediaPlayerSeekButton />
    <MediaPlayerVolume />
    <MediaPlayerTime />
    <MediaPlayerLoop />
    <MediaPlayerCaptions />
    <MediaPlayerQuality />
    <MediaPlayerSettings />
    <MediaPlayerPip />
    <MediaPlayerFullscreen />
  </MediaPlayerControls>
</MediaPlayer>`,
      dataAttributes: [
        { part: "MediaPlayer", name: "data-slot", values: "media-player" },
        { part: "MediaPlayer", name: "data-variant", values: "default | neutral | minimal" },
        { part: "MediaPlayer", name: "data-paused", values: "present when paused" },
        { part: "MediaPlayer", name: "data-fullscreen", values: "present in fullscreen" },
        { part: "MediaPlayer", name: "data-controls-hidden", values: "present when controls hide" },
        { part: "MediaPlayerVideo", name: "data-slot", values: "media-player-video" },
        { part: "MediaPlayerAudio", name: "data-slot", values: "media-player-audio" },
        { part: "MediaPlayerControls", name: "data-slot", values: "media-player-controls" },
        { part: "MediaPlayerControls", name: "data-visible", values: "present when shown" },
        { part: "MediaPlayerPlay", name: "data-slot", values: "media-player-play" },
        { part: "MediaPlayerSeek", name: "data-slot", values: "media-player-seek" },
        { part: "MediaPlayerSeekButton", name: "data-slot", values: "media-player-seek-button" },
        { part: "MediaPlayerVolume", name: "data-slot", values: "media-player-volume" },
        { part: "MediaPlayerTime", name: "data-slot", values: "media-player-time" },
        { part: "MediaPlayerLoop", name: "data-slot", values: "media-player-loop" },
        { part: "MediaPlayerCaptions", name: "data-slot", values: "media-player-captions" },
        { part: "MediaPlayerQuality", name: "data-slot", values: "media-player-quality" },
        { part: "MediaPlayerBigPlay", name: "data-slot", values: "media-player-big-play" },
        { part: "MediaPlayerSettings", name: "data-slot", values: "media-player-settings" },
        { part: "MediaPlayerPip", name: "data-slot", values: "media-player-pip" },
        { part: "MediaPlayerFullscreen", name: "data-slot", values: "media-player-fullscreen" },
        { part: "MediaPlayerLoading", name: "data-slot", values: "media-player-loading" },
        { part: "MediaPlayerError", name: "data-slot", values: "media-player-error" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
        keys: [
          { key: "Space / K", description: "Plays or pauses." },
          { key: "Arrow Left / Right", description: "Seeks 5 seconds back or forward." },
          { key: "J / L", description: "Seeks 10 seconds back or forward." },
          { key: "Arrow Up / Down", description: "Raises or lowers the volume." },
          { key: "M", description: "Mutes or unmutes." },
          { key: "F", description: "Turns fullscreen on or off." },
          { key: "C", description: "Turns captions on or off." },
          { key: "0 to 9", description: "Jumps to that tenth of the media." },
          { key: "Home / End", description: "Jumps to the start or the end." },
        ],
      },
    },
  },
});

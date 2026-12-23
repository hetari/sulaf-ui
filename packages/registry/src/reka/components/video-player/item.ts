import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "video-player",
  title: "Video Player",
  categories: ["media"],
  description:
    "A video player built on Video.js, with composable controls for files, HLS, YouTube and Vimeo.",
  // Video.js loads these engines itself, so no file imports them.
  dependencies: ["@videojs/hlsjs-video", "@videojs/youtube-video", "@videojs/vimeo-video"],
  meta: {
    docs: {
      whenToUse: [
        "A page plays one video from a file, an HLS stream, YouTube or Vimeo.",
        "The controls must match the app, or be rearranged and restyled.",
      ],
      avoid: ["Sound only: use audio-player."],
      anatomy: `<VideoPlayer>
  <VideoPlayerVideo />
  <VideoPlayerBigPlay />
  <VideoPlayerLoading />
  <VideoPlayerError />
  <VideoPlayerFeedback />
  <VideoPlayerControls>
    <VideoPlayerSeek />
    <VideoPlayerPlay />
    <VideoPlayerSeekButton />
    <VideoPlayerVolume />
    <VideoPlayerTime />
    <VideoPlayerLoop />
    <VideoPlayerCaptions />
    <VideoPlayerSettings />
    <VideoPlayerPip />
    <VideoPlayerFullscreen />
  </VideoPlayerControls>
</VideoPlayer>`,
      dataAttributes: [
        { part: "VideoPlayer", name: "data-slot", values: "video-player" },
        { part: "VideoPlayer", name: "data-variant", values: "default | neutral | minimal" },
        { part: "VideoPlayer", name: "data-paused", values: "present when paused" },
        { part: "VideoPlayer", name: "data-fullscreen", values: "present in fullscreen" },
        { part: "VideoPlayer", name: "data-controls-hidden", values: "present when controls hide" },
        { part: "VideoPlayerVideo", name: "data-slot", values: "video-player-video" },
        { part: "VideoPlayerControls", name: "data-slot", values: "video-player-controls" },
        { part: "VideoPlayerControls", name: "data-visible", values: "present when shown" },
        { part: "VideoPlayerPlay", name: "data-slot", values: "video-player-play" },
        { part: "VideoPlayerSeek", name: "data-slot", values: "video-player-seek" },
        { part: "VideoPlayerSeekButton", name: "data-slot", values: "video-player-seek-button" },
        { part: "VideoPlayerVolume", name: "data-slot", values: "video-player-volume" },
        { part: "VideoPlayerTime", name: "data-slot", values: "video-player-time" },
        { part: "VideoPlayerLoop", name: "data-slot", values: "video-player-loop" },
        { part: "VideoPlayerCaptions", name: "data-slot", values: "video-player-captions" },
        { part: "VideoPlayerBigPlay", name: "data-slot", values: "video-player-big-play" },
        { part: "VideoPlayerSettings", name: "data-slot", values: "video-player-settings" },
        { part: "VideoPlayerPip", name: "data-slot", values: "video-player-pip" },
        { part: "VideoPlayerFullscreen", name: "data-slot", values: "video-player-fullscreen" },
        { part: "VideoPlayerLoading", name: "data-slot", values: "video-player-loading" },
        { part: "VideoPlayerError", name: "data-slot", values: "video-player-error" },
        { part: "VideoPlayerFeedback", name: "data-slot", values: "video-player-feedback" },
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
          { key: "I", description: "Turns picture-in-picture on or off." },
          { key: "< / >", description: "Plays slower or faster." },
          { key: ", / .", description: "Goes one frame back or ahead while paused." },
          { key: "0 to 9", description: "Jumps to that tenth of the video." },
          { key: "Home / End", description: "Jumps to the start or the end." },
        ],
      },
    },
  },
});

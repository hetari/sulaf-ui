import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "audio-player",
  title: "Audio Player",
  categories: ["media"],
  description:
    "An audio player built on Audio.js, with a cover, seek bar, volume, speed list and keyboard shortcuts.",
  // `audio` imports `audio-buffer` without listing it, so a Vite build needs it.
  dependencies: ["audio-buffer"],
  meta: {
    docs: {
      whenToUse: [
        "Music, podcasts, voice notes and samples that need a waveform, chapters or a loop.",
      ],
      avoid: ["Video, HLS or YouTube: use the Video Player."],
      anatomy: `<AudioPlayer>
  <AudioPlayerCover />
  <AudioPlayerPlay />
  <AudioPlayerSeek />
  <AudioPlayerTime />
  <AudioPlayerVolume />
  <AudioPlayerSpeed />
</AudioPlayer>`,
      dataAttributes: [
        { part: "AudioPlayer", name: "data-slot", values: "audio-player" },
        { part: "AudioPlayer", name: "data-status", values: "idle | loading | ready | error" },
        { part: "AudioPlayer", name: "data-playing", values: "present while playing" },
        { part: "AudioPlayerCover", name: "data-slot", values: "audio-player-cover" },
        { part: "AudioPlayerPlay", name: "data-slot", values: "audio-player-play" },
        { part: "AudioPlayerSeek", name: "data-slot", values: "audio-player-seek" },
        { part: "AudioPlayerTime", name: "data-slot", values: "audio-player-time" },
        { part: "AudioPlayerSpeed", name: "data-slot", values: "audio-player-speed" },
        { part: "AudioPlayerVolume", name: "data-slot", values: "audio-player-volume" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
        keys: [
          { key: "Space / K", description: "Plays or pauses." },
          { key: "Arrow Left / Right", description: "Seeks 5 seconds back or forward." },
          { key: "J / L", description: "Seeks 10 seconds back or forward." },
          { key: "< / >", description: "Plays slower or faster." },
          { key: "Arrow Up / Down", description: "Turns the volume up or down." },
          { key: "M", description: "Mutes or unmutes." },
          { key: "0 – 9", description: "Jumps to 0% to 90%." },
          { key: "Home / End", description: "Jumps to the start or the end." },
        ],
      },
    },
  },
});

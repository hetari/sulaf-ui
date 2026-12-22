import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "audio-chapters",
  title: "Audio Chapters",
  categories: ["media"],
  description: "A list of chapters for the audio player, with a tick on the seek bar for each.",
  meta: {
    docs: {
      whenToUse: ["A long track or episode with named parts to jump to."],
      avoid: ["Video chapters: use the Video Player."],
    },
  },
});

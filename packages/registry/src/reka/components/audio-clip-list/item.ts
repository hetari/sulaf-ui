import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "audio-clip-list",
  title: "Audio Clip List",
  categories: ["media"],
  description:
    "A list of clips, each with a play button, name, tempo, key and its own waveform to seek.",
  meta: {
    docs: {
      whenToUse: ["Many short samples or takes to compare, one playing at a time."],
      avoid: ["One track or episode: use the Audio Player."],
    },
  },
});

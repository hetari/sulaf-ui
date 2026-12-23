import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "audio-waveform",
  title: "Audio Waveform",
  categories: ["media"],
  description: "A waveform you click to seek, with an optional part that repeats in a loop.",
  meta: {
    docs: {
      whenToUse: ["The user seeks by the shape of the sound, or repeats a part of it."],
      avoid: [
        "A long track that needs close positions: use the Audio Waveform Scroller.",
        "A plain seek bar is enough: use AudioPlayerSeek from the Audio Player.",
      ],
    },
  },
});

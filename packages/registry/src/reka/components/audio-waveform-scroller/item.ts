import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "audio-waveform-scroller",
  title: "Audio Waveform Scroller",
  categories: ["media"],
  description:
    "A zoomed waveform that scrolls under a fixed playhead, with an overview strip and zoom buttons.",
  meta: {
    docs: {
      whenToUse: ["The user finds an exact place in a long track, such as for editing or DJ cues."],
      avoid: ["A short clip that fits in one view: use the Audio Waveform."],
    },
  },
});

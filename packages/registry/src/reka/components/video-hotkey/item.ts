import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "video-hotkey",
  title: "Video Hotkey",
  categories: ["media"],
  description: "Your own keyboard shortcuts for the video player.",
  meta: {
    docs: {
      whenToUse: ["A video-player needs keys of its own, or other keys than the built-in ones."],
    },
  },
});

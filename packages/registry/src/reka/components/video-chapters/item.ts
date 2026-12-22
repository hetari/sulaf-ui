import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "video-chapters",
  title: "Video Chapters",
  categories: ["media"],
  description: "The current chapter title for the video player, which opens the chapter list.",
  meta: {
    docs: {
      whenToUse: [
        "A video-player whose media has a chapters track should name the current chapter.",
      ],
      dataAttributes: [{ part: "VideoChapters", name: "data-slot", values: "video-chapters" }],
    },
  },
});

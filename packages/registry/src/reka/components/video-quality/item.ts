import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "video-quality",
  title: "Video Quality",
  categories: ["media"],
  description: "A quality menu for the video player, for streams with several levels such as HLS.",
  meta: {
    docs: {
      whenToUse: [
        "A video-player plays a stream with several levels and needs its own quality button.",
      ],
      avoid: ["One button is enough: the settings menu of video-player already lists the levels."],
      dataAttributes: [{ part: "VideoQuality", name: "data-slot", values: "video-quality" }],
    },
  },
});

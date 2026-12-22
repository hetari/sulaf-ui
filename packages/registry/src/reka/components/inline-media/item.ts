import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "inline-media",
  title: "Inline Media",
  categories: ["media"],
  description:
    "Small pictures, videos or emoji inside a line of text, sized with the font and able to change.",
  meta: {
    docs: {
      whenToUse: ["A headline with small pictures, videos or emoji between its words."],
      avoid: [
        "One picture that shows a second one on hover or click: use pixel-reveal.",
        "An icon that toggles between two states: use swap.",
        "A loop of many pictures in a row: use marquee.",
      ],
      anatomy: `<h1>
  Words <InlineMedia><img src="…" alt="" /></InlineMedia> and more words
</h1>`,
      dataAttributes: [
        { part: "InlineMedia", name: "data-slot", values: "inline-media, inline-media-item" },
        { part: "InlineMedia", name: "data-shape", values: "square | portrait | pill | circle" },
        { part: "InlineMedia", name: "data-variant", values: "default | tile" },
        { part: "InlineMedia", name: "data-transition", values: "blur | fade | slide | flip" },
        { part: "InlineMedia", name: "data-state", values: "active | inactive, on each item" },
      ],
    },
  },
});

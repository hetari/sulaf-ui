import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "marquee-3d",
  title: "3D Marquee",
  categories: ["animation"],
  description:
    "A tilted grid of images whose columns scroll without end, as a backdrop for a heading.",

  meta: {
    docs: {
      whenToUse: ["A backdrop of many images behind a hero heading or above a template gallery."],
      avoid: ["Logos or quotes that people should read: use marquee."],
      anatomy: `<Marquee3D :images="images">
  Heading
</Marquee3D>`,
      dataAttributes: [{ part: "Marquee3D", name: "data-slot", values: "marquee-3d" }],
    },
  },
});

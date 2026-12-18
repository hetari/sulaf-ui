import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "border-beam",
  title: "Border Beam",
  categories: ["animation"],
  description:
    "A conic beam clipped to the border ring. Set color, length, thickness, duration, and reveal modes.",

  meta: {
    docs: {
      anatomy: `<BorderBeam>
  Content
</BorderBeam>`,
    },
  },
});

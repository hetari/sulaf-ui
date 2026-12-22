import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "animated-beam",
  title: "Animated Beam",
  categories: ["animation"],
  description: "A light that travels along a line from one element to another.",

  meta: {
    docs: {
      whenToUse: ["Show that data moves from one element to another, such as an app to a server."],
      avoid: ["A light around the border of one element: use border-beam."],
      anatomy: `<div class="relative flex justify-between">
  <AnimatedBeam :from="a" :to="b" />
  <div ref="a" class="relative bg-background">A</div>
  <div ref="b" class="relative bg-background">B</div>
</div>`,
    },
  },
});

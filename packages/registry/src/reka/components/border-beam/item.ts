import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "border-beam",
  title: "Border Beam",
  categories: ["animation"],
  description: "A short light that travels around the border of its parent.",

  meta: {
    docs: {
      whenToUse: ["Draw the eye to one card or button."],
      avoid: [
        "A soft glow over the whole border: use shine-border.",
        "A light between two elements: use animated-beam.",
      ],
      anatomy: `<div class="relative overflow-hidden rounded-xl border">
  Content
  <BorderBeam />
</div>`,
    },
  },
});

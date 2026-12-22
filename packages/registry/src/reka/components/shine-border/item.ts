import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "shine-border",
  title: "Shine Border",
  categories: ["animation"],
  description: "A soft shine that moves over the border of its parent.",

  meta: {
    docs: {
      whenToUse: ["A quiet highlight on the border of a card or a form."],
      avoid: ["One sharp light that travels around: use border-beam."],
      anatomy: `<div class="relative rounded-xl">
  Content
  <ShineBorder />
</div>`,
    },
  },
});

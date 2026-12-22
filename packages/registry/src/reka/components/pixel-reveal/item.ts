import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "pixel-reveal",
  title: "Pixel Reveal",
  categories: ["image-effects"],
  description:
    "Changes one picture into another behind squares that cover it in random order and then clear.",
  meta: {
    docs: {
      whenToUse: [
        "A picture, such as a team photo or a product shot, shows a second one on hover or click.",
      ],
      avoid: [
        "An icon that toggles between two states: use swap.",
        "The user compares two pictures side by side: use compare-slider.",
        "One photo sharpens from pixel blocks as it scrolls into view: use image-effect-pixel.",
      ],
      anatomy: `<PixelReveal aria-label="Show the other photo">
  <img src="…" alt="" />
  <template #reveal>
    <img src="…" alt="" />
  </template>
</PixelReveal>`,
      dataAttributes: [
        {
          part: "PixelReveal",
          name: "data-slot",
          values: "pixel-reveal, pixel-reveal-before, pixel-reveal-after, pixel-reveal-pixels",
        },
        { part: "PixelReveal", name: "data-state", values: "on | off" },
        { part: "PixelReveal", name: "data-disabled", values: "present when disabled" },
        { part: "PixelReveal", name: "data-covered", values: "on the squares while they cover" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          { key: "Enter / Space", description: "Changes the picture, in both activation modes." },
          { key: "Tab", description: "Moves focus to the picture." },
        ],
      },
    },
  },
});

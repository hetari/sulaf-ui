import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "image-zoom",
  title: "Image Zoom",
  categories: ["image-effects"],
  description:
    "Select a photo, screenshot or SVG diagram to see it enlarged over the page, then select again or press Escape to go back.",
  meta: {
    docs: {
      whenToUse: [
        "A product photo, a chart in an article or a diagram that is too detailed at column width.",
      ],
      avoid: [
        "Choosing the part of a photo to keep: use cropper.",
        "A set of photos that people page through: use the shadcn-vue carousel.",
      ],
      dataAttributes: [
        { part: "ImageZoom", name: "data-slot", values: "image-zoom" },
        { part: "ImageZoom", name: "data-state", values: "open | closed" },
        {
          part: "ImageZoom",
          name: "data-slot",
          values:
            "image-zoom-place | image-zoom-frame | image-zoom-content | image-zoom-backdrop | image-zoom-stage | image-zoom-close",
        },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
        keys: [
          { key: "Enter / Space", description: "Enlarges the focused image." },
          { key: "Escape", description: "Closes the enlarged view." },
          { key: "Tab / Shift + Tab", description: "Stays inside the enlarged view." },
        ],
      },
    },
  },
});

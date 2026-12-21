import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "masonry",
  title: "Masonry",
  categories: ["layout"],
  description:
    "A responsive masonry layout that renders only the items near the window, with automatic columns and server fallback.",
  meta: {
    docs: {
      whenToUse: [
        "Many items of different heights in columns, such as a photo wall. Only the items near the window are in the page.",
      ],
      anatomy: `<Masonry>
  <MasonryItem />
</Masonry>`,
      dataAttributes: [
        { part: "Masonry", name: "data-slot", values: "masonry" },
        { part: "MasonryItem", name: "data-slot", values: "masonry-item" },
      ],
    },
  },
});

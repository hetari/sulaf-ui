import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "masonry",
  title: "Masonry",
  categories: ["layout"],
  description:
    "A responsive masonry layout that renders only the items near the window, with automatic columns and server fallback.",
  meta: {
    docs: {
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

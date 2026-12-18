import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "sortable",
  title: "Sortable",
  categories: ["layout"],
  description: "A drag and drop list that reorders items with the pointer or the keyboard.",
  meta: {
    docs: {
      whenToUse: ["The user reorders one list."],
      avoid: ["Moving cards between columns: use kanban."],
      anatomy: `<Sortable>
  <SortableContent>
    <SortableItem>
      <SortableItemHandle />
    </SortableItem>
  </SortableContent>
  <SortableOverlay />
</Sortable>`,
      dataAttributes: [
        { part: "SortableContent", name: "data-slot", values: "sortable-content" },
        {
          part: "SortableContent",
          name: "data-orientation",
          values: "vertical | horizontal | mixed",
        },
        { part: "SortableItem", name: "data-slot", values: "sortable-item" },
        { part: "SortableItem", name: "data-dragging", values: "present when the item is dragged" },
        {
          part: "SortableItem",
          name: "data-disabled",
          values: "present when the item is disabled",
        },
        { part: "SortableItemHandle", name: "data-slot", values: "sortable-item-handle" },
        {
          part: "SortableItemHandle",
          name: "data-dragging",
          values: "present when its item is dragged",
        },
        {
          part: "SortableItemHandle",
          name: "data-disabled",
          values: "present when the handle is disabled",
        },
        { part: "SortableOverlay", name: "data-slot", values: "sortable-overlay" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/",
        keys: [
          {
            key: "Space, Enter",
            description: "Picks up the focused item. Press again to drop it.",
          },
          { key: "Arrow keys", description: "Moves the picked up item along the list." },
          { key: "Escape", description: "Cancels the move and returns the item to its place." },
        ],
      },
    },
  },
});

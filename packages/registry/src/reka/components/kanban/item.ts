import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "kanban",
  title: "Kanban",
  categories: ["layout"],
  description: "A drag and drop board that moves cards between columns and reorders the columns.",
  meta: {
    docs: {
      whenToUse: [
        "Cards that move between columns, such as tasks by status, and columns that reorder.",
      ],
      avoid: ["Reordering one list: use sortable."],
      anatomy: `<Kanban>
  <KanbanBoard>
    <KanbanColumn>
      <KanbanColumnHandle />
      <KanbanItem>
        <KanbanItemHandle />
      </KanbanItem>
    </KanbanColumn>
  </KanbanBoard>
  <KanbanOverlay />
</Kanban>`,
      dataAttributes: [
        { part: "KanbanBoard", name: "data-slot", values: "kanban-board" },
        { part: "KanbanColumn", name: "data-slot", values: "kanban-column" },
        {
          part: "KanbanColumn",
          name: "data-dragging",
          values: "present when the column is dragged",
        },
        {
          part: "KanbanColumn",
          name: "data-disabled",
          values: "present when the column is disabled",
        },
        {
          part: "KanbanColumn",
          name: "data-over",
          values: "present when the column holds the dragged item",
        },
        { part: "KanbanColumnHandle", name: "data-slot", values: "kanban-column-handle" },
        {
          part: "KanbanColumnHandle",
          name: "data-dragging",
          values: "present when its column is dragged",
        },
        {
          part: "KanbanColumnHandle",
          name: "data-disabled",
          values: "present when the handle is disabled",
        },
        { part: "KanbanItem", name: "data-slot", values: "kanban-item" },
        { part: "KanbanItem", name: "data-dragging", values: "present when the item is dragged" },
        { part: "KanbanItem", name: "data-disabled", values: "present when the item is disabled" },
        { part: "KanbanItemHandle", name: "data-slot", values: "kanban-item-handle" },
        {
          part: "KanbanItemHandle",
          name: "data-dragging",
          values: "present when its item is dragged",
        },
        {
          part: "KanbanItemHandle",
          name: "data-disabled",
          values: "present when the handle is disabled",
        },
        { part: "KanbanOverlay", name: "data-slot", values: "kanban-overlay" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/",
        keys: [
          {
            key: "Space, Enter",
            description: "Picks up the focused card or column. Press again to drop it.",
          },
          { key: "Tab", description: "Drops what you picked up." },
          { key: "Arrow keys", description: "Moves what you picked up, also to another column." },
          { key: "Escape", description: "Cancels the move and returns it to its place." },
        ],
      },
    },
  },
});

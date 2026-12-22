import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "marquee-select",
  title: "Marquee Select",
  categories: ["selection"],
  description: "Drag a box over files, photos or rows to select them.",
  meta: {
    docs: {
      whenToUse: ["The user picks many files or photos at once by dragging a box over them."],
      avoid: [
        "A list where clicks are enough: use listbox.",
        "A scrolling ticker: use marquee.",
        "Moving items by dragging them: use sortable or kanban.",
      ],
      anatomy: `<MarqueeSelect>
  <MarqueeSelectContent>
    <MarqueeSelectItem />
  </MarqueeSelectContent>
</MarqueeSelect>`,
      dataAttributes: [
        { part: "MarqueeSelect", name: "data-slot", values: "marquee-select" },
        { part: "MarqueeSelectContent", name: "data-slot", values: "marquee-select-content" },
        { part: "MarqueeSelectItem", name: "data-slot", values: "marquee-select-item" },
        { part: "MarqueeSelectItem", name: "data-state", values: "checked | unchecked" },
        { part: "MarqueeSelectItem", name: "data-highlighted", values: "present when highlighted" },
        { part: "MarqueeSelectItem", name: "data-disabled", values: "present when disabled" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/",
        keys: [
          {
            key: "ArrowDown / ArrowUp",
            description:
              "Moves to the next or previous item. With `orientation` set to `horizontal`, use ArrowRight and ArrowLeft.",
          },
          { key: "Home / End", description: "Moves to the first or last item." },
          {
            key: "Shift + arrow",
            description: "Extends the range from the last item you selected with a click or Space.",
          },
          { key: "Space / Enter", description: "Selects only the focused item." },
          { key: "Ctrl + Space, Cmd + Space", description: "Adds or removes the focused item." },
          { key: "Shift + Space", description: "Selects a range up to the focused item." },
          {
            key: "Shift + Home / End",
            description: "Extends the range to the first or last item.",
          },
          { key: "Ctrl + A, Cmd + A", description: "Selects all items." },
          {
            key: "Type a character",
            description: "Moves to the next item that starts with what you type.",
          },
          { key: "Escape", description: "Cancels a drag. With no drag, clears the selection." },
        ],
      },
    },
  },
});

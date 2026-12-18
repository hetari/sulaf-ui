import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "show-more",
  title: "Show More",
  categories: ["data-display"],
  description:
    "Cuts long content to a set number of lines, with a button to show the rest, an optional fade and a height animation.",
  meta: {
    docs: {
      whenToUse: ["Long content that shows a few lines first."],
      avoid: ["Hiding all of the content behind a title: use the shadcn-vue Accordion."],
      anatomy: `<ShowMore>
  <ShowMoreItem value="item">
    <ShowMoreContent />
    <ShowMoreButton />
  </ShowMoreItem>
</ShowMore>`,
      dataAttributes: [
        { part: "ShowMore", name: "data-slot", values: "show-more" },
        { part: "ShowMoreItem", name: "data-slot", values: "show-more-item" },
        { part: "ShowMoreItem", name: "data-state", values: "open | closed" },
        { part: "ShowMoreContent", name: "data-slot", values: "show-more-content" },
        { part: "ShowMoreContent", name: "data-state", values: "open | closed" },
        { part: "Clipped box", name: "data-slot", values: "show-more-viewport" },
        { part: "ShowMoreButton", name: "data-slot", values: "show-more-button" },
        { part: "ShowMoreButton", name: "data-state", values: "open | closed" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/",
        keys: [
          { key: "Enter / Space", description: "On the button, shows more or less." },
          { key: "Tab / Shift + Tab", description: "Moves to the next or previous control." },
          {
            key: "Arrow Up / Arrow Down",
            description: "Moves between the buttons of one ShowMore.",
          },
          { key: "Home / End", description: "Moves to the first or last button." },
        ],
      },
    },
  },
});

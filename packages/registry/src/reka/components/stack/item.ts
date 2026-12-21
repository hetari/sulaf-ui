import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "stack",
  title: "Stack",
  categories: ["layout"],
  description:
    "Items piled on top of each other that fan out into a list on hover, like stacked toasts.",
  meta: {
    docs: {
      whenToUse: ["Notifications or a short list that stays small until the user looks at it."],
      avoid: ["Long lists: every item is in the page."],
      anatomy: `<Stack>
  <StackItem />
</Stack>`,
      dataAttributes: [
        { part: "Stack", name: "data-slot", values: "stack" },
        { part: "Stack", name: "data-state", values: "expanded | collapsed" },
        { part: "Stack", name: "data-side", values: "top | bottom" },
        { part: "StackItem", name: "data-slot", values: "stack-item" },
        { part: "StackItem", name: "data-state", values: "expanded | collapsed" },
      ],
    },
  },
});

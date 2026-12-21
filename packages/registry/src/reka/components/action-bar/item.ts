import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "action-bar",
  title: "Action Bar",
  categories: ["actions"],
  description:
    "A floating bar at the top or bottom of the viewport with actions for the selected items.",
  meta: {
    docs: {
      whenToUse: [
        "Actions for the items a user selected in a list, a table or a file view.",
        "A bar for unsaved changes.",
      ],
      avoid: [
        "Actions for selected text: use selection-toolbar.",
        "The main actions of a screen: use speed-dial.",
      ],
      anatomy: `<ActionBar>
  <ActionBarSelection>
    <ActionBarSeparator />
    <ActionBarClose />
  </ActionBarSelection>
  <ActionBarSeparator />
  <ActionBarGroup>
    <ActionBarItem />
  </ActionBarGroup>
</ActionBar>`,
      dataAttributes: [
        { part: "ActionBar", name: "data-slot", values: "action-bar" },
        { part: "ActionBar", name: "data-state", values: "open | closed" },
        { part: "ActionBar", name: "data-side", values: "top | bottom" },
        { part: "ActionBar", name: "data-align", values: "start | center | end" },
        { part: "ActionBar", name: "data-orientation", values: "horizontal | vertical" },
        { part: "ActionBarSelection", name: "data-slot", values: "action-bar-selection" },
        { part: "ActionBarGroup", name: "data-slot", values: "action-bar-group" },
        { part: "ActionBarItem", name: "data-slot", values: "action-bar-item" },
        { part: "ActionBarClose", name: "data-slot", values: "action-bar-close" },
        { part: "ActionBarSeparator", name: "data-slot", values: "action-bar-separator" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/",
        keys: [
          { key: "Tab", description: "Moves into and out of the bar." },
          { key: "ArrowRight / ArrowLeft", description: "Moves to the next or previous button." },
          { key: "ArrowDown / ArrowUp", description: "Moves between buttons in a vertical bar." },
          { key: "Home / End", description: "Moves to the first or last button." },
          { key: "Enter / Space", description: "Runs the button." },
          { key: "Escape", description: "Closes the bar." },
        ],
      },
    },
  },
});

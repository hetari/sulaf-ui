import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "action-bar",
  title: "Action Bar",
  description:
    "A floating bar at the top or bottom of the viewport with actions for the selected items.",
  meta: {
    docs: {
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
          { key: "Tab", description: "Moves to the items, then to the close button." },
          { key: "ArrowRight / ArrowLeft", description: "Moves to the next or previous item." },
          { key: "ArrowDown / ArrowUp", description: "Moves between items in a vertical bar." },
          { key: "Home / End", description: "Moves to the first or last item." },
          { key: "Enter / Space", description: "Runs the item." },
          { key: "Escape", description: "Closes the bar." },
        ],
      },
    },
  },
});

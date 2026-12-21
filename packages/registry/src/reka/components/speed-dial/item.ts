import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "speed-dial",
  title: "Speed Dial",
  categories: ["actions"],
  description:
    "A floating action button that opens a set of actions with a staggered animation. Opens on click or hover, in any direction.",
  meta: {
    docs: {
      whenToUse: [
        "A floating button that opens the few main actions of a screen, such as share, copy and like.",
      ],
      avoid: ["Actions that depend on a selection: use action-bar."],
      anatomy: `<SpeedDial>
  <SpeedDialContent>
    <SpeedDialItem>
      <SpeedDialLabel />
      <SpeedDialAction />
    </SpeedDialItem>
  </SpeedDialContent>
  <SpeedDialTrigger />
</SpeedDial>`,
      dataAttributes: [
        { part: "SpeedDial", name: "data-slot", values: "speed-dial" },
        { part: "SpeedDial", name: "data-state", values: "open | closed" },
        { part: "SpeedDial", name: "data-side", values: "top | right | bottom | left" },
        { part: "SpeedDial", name: "data-disabled", values: "present when disabled" },
        { part: "SpeedDialTrigger", name: "data-slot", values: "speed-dial-trigger" },
        { part: "SpeedDialTrigger", name: "data-state", values: "open | closed" },
        { part: "SpeedDialContent", name: "data-slot", values: "speed-dial-content" },
        { part: "SpeedDialContent", name: "data-state", values: "open | closed" },
        { part: "SpeedDialItem", name: "data-slot", values: "speed-dial-item" },
        { part: "SpeedDialItem", name: "data-state", values: "open | closed" },
        { part: "SpeedDialAction", name: "data-slot", values: "speed-dial-action" },
        { part: "SpeedDialLabel", name: "data-slot", values: "speed-dial-label" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",
        keys: [
          { key: "Enter / Space", description: "On the trigger, opens or closes the actions." },
          {
            key: "Tab / Shift + Tab",
            description: "Moves between the actions. Leaving them closes the dial.",
          },
          { key: "Escape", description: "Closes the dial and moves focus to the trigger." },
        ],
      },
    },
  },
});

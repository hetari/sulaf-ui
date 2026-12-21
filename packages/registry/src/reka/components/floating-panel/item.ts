import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "floating-panel",
  title: "Floating Panel",
  categories: ["overlays"],
  description: "A window over the page that the user can drag, resize, minimize and maximize.",
  meta: {
    docs: {
      whenToUse: [
        "A tool that stays open while the user works in the page, such as an inspector, notes or a chat.",
      ],
      avoid: ["A question or form that must be finished first: use the shadcn-vue Dialog."],
      anatomy: `<FloatingPanel>
  <FloatingPanelTrigger />
  <FloatingPanelContent>
    <FloatingPanelHeader>
      <FloatingPanelTitle />
      <FloatingPanelMinimize />
      <FloatingPanelMaximize />
      <FloatingPanelClose />
    </FloatingPanelHeader>
    <FloatingPanelBody />
  </FloatingPanelContent>
</FloatingPanel>

<!-- Once in the app root, for panels with \`persist\`. -->
<FloatingPanelOutlet />`,
      dataAttributes: [
        { part: "FloatingPanelTrigger", name: "data-state", values: "open | closed" },
        { part: "FloatingPanelContent", name: "data-state", values: "open | closed" },
        {
          part: "FloatingPanelContent",
          name: "data-stage",
          values: "default | minimized | maximized",
        },
        { part: "FloatingPanelContent", name: "data-dragging", values: "present while dragged" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
        keys: [
          { key: "Enter / Space", description: "Opens or closes the panel from the trigger." },
          { key: "Tab", description: "Moves through the panel and on to the page." },
          {
            key: "Arrow keys",
            description: "Move the panel from its header, or resize it from the corner.",
          },
          { key: "Shift + Arrow keys", description: "Move or resize in bigger steps." },
          { key: "Escape", description: "Closes the panel." },
        ],
      },
    },
  },
});

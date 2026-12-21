import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "tour",
  title: "Tour",
  categories: ["overlays"],
  description:
    "A guided tour that highlights elements and walks users through them, one step at a time.",
  meta: {
    docs: {
      whenToUse: ["Showing new users around, or announcing a feature, one element at a time."],
      avoid: ["A hint on one element: use the shadcn-vue Tooltip or Popover."],
      anatomy: `<Tour>
  <TourSpotlight />
  <TourSpotlightRing />
  <TourStep>
    <TourArrow />
    <TourClose />
    <TourHeader>
      <TourTitle />
      <TourDescription />
    </TourHeader>
    <TourFooter>
      <TourStepCounter />
      <TourSkip />
      <TourPrev />
      <TourNext />
    </TourFooter>
  </TourStep>
</Tour>`,
      dataAttributes: [
        { part: "TourSpotlight", name: "data-slot", values: "tour-spotlight" },
        { part: "TourSpotlight", name: "data-state", values: "open | closed" },
        { part: "TourSpotlightRing", name: "data-slot", values: "tour-spotlight-ring" },
        { part: "TourStep", name: "data-slot", values: "tour-step" },
        { part: "TourStep", name: "data-state", values: "open | closed" },
        { part: "TourStep", name: "data-side", values: "top | right | bottom | left" },
        { part: "TourStep", name: "data-align", values: "start | center | end" },
        { part: "TourArrow", name: "data-slot", values: "tour-arrow" },
        { part: "TourClose", name: "data-slot", values: "tour-close" },
        { part: "TourHeader", name: "data-slot", values: "tour-header" },
        { part: "TourTitle", name: "data-slot", values: "tour-title" },
        { part: "TourDescription", name: "data-slot", values: "tour-description" },
        { part: "TourFooter", name: "data-slot", values: "tour-footer" },
        { part: "TourStepCounter", name: "data-slot", values: "tour-step-counter" },
        { part: "TourPrev", name: "data-slot", values: "tour-prev" },
        { part: "TourNext", name: "data-slot", values: "tour-next" },
        { part: "TourSkip", name: "data-slot", values: "tour-skip" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
        keys: [
          { key: "Tab / Shift + Tab", description: "Moves between the controls of the step." },
          { key: "Enter / Space", description: "Runs the focused button." },
          {
            key: "Escape",
            description: "Closes the tour. A required step ignores it.",
          },
        ],
      },
    },
  },
});

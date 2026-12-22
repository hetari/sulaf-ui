import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "compare-slider",
  title: "Compare Slider",
  categories: ["image-effects"],
  description:
    "Compare two images or blocks with a draggable divider, horizontal or vertical, in LTR and RTL.",
  meta: {
    docs: {
      whenToUse: ["Before and after photos, or two designs on top of each other."],
      anatomy: `<CompareSlider>
  <CompareSliderBefore>
    <CompareSliderLabel />
  </CompareSliderBefore>
  <CompareSliderAfter>
    <CompareSliderLabel />
  </CompareSliderAfter>
  <CompareSliderHandle />
</CompareSlider>`,
      dataAttributes: [
        { part: "CompareSlider", name: "data-slot", values: "compare-slider" },
        { part: "CompareSliderBefore", name: "data-slot", values: "compare-slider-before" },
        { part: "CompareSliderAfter", name: "data-slot", values: "compare-slider-after" },
        { part: "CompareSliderHandle", name: "data-slot", values: "compare-slider-handle" },
        { part: "CompareSliderLabel", name: "data-slot", values: "compare-slider-label" },
        { part: "CompareSlider", name: "data-orientation", values: "horizontal | vertical" },
        { part: "CompareSlider", name: "data-disabled", values: "present when disabled" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
        keys: [
          { key: "Arrow keys", description: "Moves the divider by one step." },
          { key: "Shift + Arrow keys", description: "Moves the divider by ten steps." },
          { key: "Page Up / Page Down", description: "Moves the divider by ten steps." },
          { key: "Home", description: "Moves the divider to the start." },
          { key: "End", description: "Moves the divider to the end." },
        ],
      },
    },
  },
});

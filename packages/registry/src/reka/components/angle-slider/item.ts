import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "angle-slider",
  title: "Angle Slider",
  categories: ["controls"],
  description:
    "A circular slider to pick angles or ranges with mouse, touch or keyboard, in LTR and RTL.",
  meta: {
    docs: {
      whenToUse: ["A value or a range on a circle, such as a rotation or a direction."],
      avoid: ["A value on a line: use the shadcn-vue Slider."],
      anatomy: `<AngleSlider>
  <AngleSliderTrack>
    <AngleSliderRange />
  </AngleSliderTrack>
  <AngleSliderThumb />
  <AngleSliderValue />
</AngleSlider>`,
      dataAttributes: [
        { part: "AngleSlider", name: "data-slot", values: "angle-slider" },
        { part: "AngleSliderTrack", name: "data-slot", values: "angle-slider-track" },
        { part: "Rail", name: "data-slot", values: "angle-slider-rail" },
        { part: "AngleSliderRange", name: "data-slot", values: "angle-slider-range" },
        { part: "AngleSliderThumb", name: "data-slot", values: "angle-slider-thumb" },
        { part: "AngleSliderValue", name: "data-slot", values: "angle-slider-value" },
        { part: "AngleSlider", name: "data-disabled", values: "present when disabled" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
        keys: [
          { key: "Arrow keys", description: "Change the focused value by one step." },
          { key: "Shift + Arrow keys", description: "Change the focused value by ten steps." },
          { key: "Page Up / Page Down", description: "Change the focused value by ten steps." },
          {
            key: "Home",
            description: "Moves the focused thumb to the minimum, or to the thumb before it.",
          },
          {
            key: "End",
            description: "Moves the focused thumb to the maximum, or to the thumb after it.",
          },
          { key: "Tab / Shift + Tab", description: "Moves between the thumbs." },
        ],
      },
    },
  },
});

import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "color-picker",
  title: "Color Picker",
  description:
    "Accessible HSL color picker with popover, built from Reka UI color primitives and shadcn-vue Popover.",
  meta: {
    docs: {
      anatomy: `<ColorPicker>
  <ColorPickerTrigger />
  <ColorPickerContent />
</ColorPicker>`,
      dataAttributes: [
        { part: "ColorPicker", name: "data-slot", values: "color-picker" },
        { part: "ColorPickerTrigger", name: "data-slot", values: "color-picker-trigger" },
        { part: "ColorPickerTrigger", name: "data-state", values: "open | closed" },
        { part: "ColorPickerContent", name: "data-slot", values: "color-picker-content" },
        { part: "ColorPickerContent", name: "data-state", values: "open | closed" },
        { part: "ColorPickerContent", name: "data-side", values: "top | right | bottom | left" },
        { part: "Color area", name: "data-slot", values: "color-picker-area" },
        {
          part: "Slider tracks",
          name: "data-slot",
          values: "color-picker-hue-track | color-picker-alpha-track",
        },
        { part: "ColorPickerSwatch", name: "data-slot", values: "color-picker-swatch" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/slider/",
        keys: [
          { key: "Enter / Space", description: "On the trigger, opens or closes the panel." },
          { key: "Escape", description: "Closes the panel and returns focus to the trigger." },
          { key: "Tab / Shift + Tab", description: "Moves between the controls." },
          { key: "Arrow keys", description: "Changes the area or the focused slider by one step." },
          { key: "Shift + Arrow keys", description: "Changes the area or a slider by ten steps." },
          {
            key: "Page Up / Page Down",
            description: "Takes a larger step in the area, a slider or a number box.",
          },
          {
            key: "Home / End",
            description:
              "In the area, moves saturation by ten steps. In a slider or number box, sets the lowest or highest value.",
          },
          { key: "Enter", description: "In a number or hex box, applies the typed value." },
        ],
      },
    },
  },
});

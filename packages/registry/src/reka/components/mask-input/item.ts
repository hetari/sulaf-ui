import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "mask-input",
  title: "Mask Input",
  categories: ["inputs"],
  description:
    "An input that formats what the user types with a pattern, such as a phone number, a date or a card number.",
  meta: {
    docs: {
      anatomy: `<MaskInput />`,
      dataAttributes: [
        { part: "MaskInput", name: "data-slot", values: "mask-input" },
        {
          part: "MaskInput",
          name: "data-invalid",
          values: "present when `invalid` is set",
        },
        { part: "MaskInput", name: "data-disabled", values: "present when disabled" },
        { part: "MaskInput", name: "data-readonly", values: "present when read only" },
        { part: "MaskInput", name: "data-required", values: "present when required" },
      ],
    },
  },
});

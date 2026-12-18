import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "phone-input",
  title: "Phone Input",
  categories: ["inputs"],
  description:
    "Phone number field with a searchable country list, formatting and validation, built on libphonenumber-js.",
  cssVars: {
    light: { success: "oklch(0.52 0.13 150)", warning: "oklch(0.55 0.12 65)" },
    dark: { success: "oklch(0.72 0.17 150)", warning: "oklch(0.78 0.16 75)" },
    theme: { "color-success": "var(--success)", "color-warning": "var(--warning)" },
  },
  meta: {
    docs: {
      whenToUse: ["Phone numbers from many countries, with a country list and validation."],
      avoid: ["Other formatted text: use mask-input."],
      anatomy: `<PhoneInput>
  <PhoneInputCountrySelect />
  <PhoneInputField />
  <PhoneInputClear />
</PhoneInput>`,
      dataAttributes: [
        { part: "PhoneInput", name: "data-slot", values: "phone-input" },
        { part: "PhoneInput, PhoneInputField", name: "data-country", values: "ISO country code" },
        {
          part: "PhoneInput, PhoneInputField",
          name: "data-variant",
          values: "default | success | warning | danger",
        },
        {
          part: "PhoneInput, PhoneInputField",
          name: "data-validation-state",
          values:
            "empty | valid | TOO_SHORT | TOO_LONG | INVALID_COUNTRY | INVALID_NUMBER | INVALID_FORMAT",
        },
        {
          part: "PhoneInput, PhoneInputField",
          name: "data-valid, data-invalid",
          values: "true | false",
        },
        { part: "PhoneInput", name: "data-disabled", values: "true | false" },
        { part: "PhoneInputField", name: "data-slot", values: "phone-input-field" },
        {
          part: "PhoneInputCountrySelect",
          name: "data-slot",
          values: "phone-input-country-select",
        },
        { part: "PhoneInputCountrySelect", name: "data-state", values: "open | closed" },
        { part: "Country list", name: "data-slot", values: "phone-input-country-content" },
        { part: "Country", name: "data-slot", values: "phone-input-country-item" },
        { part: "Country", name: "data-state", values: "checked | unchecked" },
        { part: "PhoneInputClear", name: "data-slot", values: "phone-input-clear" },
        { part: "PhoneFieldCountryFlag", name: "data-slot", values: "phone-input-flag" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/listbox/",
        keys: [
          { key: "Enter / Space", description: "On the country button, opens or closes the list." },
          { key: "Arrow Down / Arrow Up", description: "Moves through the countries." },
          { key: "Enter", description: "In the list, selects the highlighted country." },
          { key: "Escape", description: "Closes the list and returns focus to the button." },
          { key: "Tab / Shift + Tab", description: "Moves between the button, field and clear." },
        ],
      },
    },
  },
});

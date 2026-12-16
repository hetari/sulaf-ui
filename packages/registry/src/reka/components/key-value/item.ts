import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "key-value",
  title: "Key Value",
  description: "A list of key and value inputs with paste, validation and form support.",
  meta: {
    docs: {
      anatomy: `<KeyValue>
  <KeyValueList>
    <KeyValueItem>
      <KeyValueKeyInput />
      <KeyValueValueInput />
      <KeyValueRemove />
      <KeyValueError field="key" />
      <KeyValueError field="value" />
    </KeyValueItem>
  </KeyValueList>
  <KeyValueAdd />
</KeyValue>`,
      dataAttributes: [
        { part: "KeyValue", name: "data-slot", values: "key-value" },
        { part: "KeyValueList", name: "data-slot", values: "key-value-list" },
        { part: "KeyValueItem", name: "data-slot", values: "key-value-item" },
        { part: "KeyValueKeyInput", name: "data-slot", values: "key-value-key-input" },
        { part: "KeyValueValueInput", name: "data-slot", values: "key-value-value-input" },
        { part: "KeyValueRemove", name: "data-slot", values: "key-value-remove" },
        { part: "KeyValueAdd", name: "data-slot", values: "key-value-add" },
        { part: "KeyValueError", name: "data-slot", values: "key-value-error" },
        { part: "KeyValue", name: "data-disabled", values: "present when disabled" },
        { part: "KeyValue", name: "data-readonly", values: "present when read only" },
        { part: "KeyValue", name: "data-invalid", values: "present when a pair has an error" },
        {
          part: "KeyValueItem",
          name: "data-invalid",
          values: "present when the pair has an error",
        },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/",
        keys: [
          {
            key: "Enter",
            description:
              "In a key input, moves to its value. In a value input, moves to the next key, or adds a pair after the last one.",
          },
          { key: "Tab", description: "Moves between inputs and buttons." },
        ],
      },
    },
  },
});

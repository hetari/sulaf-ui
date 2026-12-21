import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "editable",
  title: "Editable",
  categories: ["inputs"],
  description: "A text field that shows as plain text and switches to an input for inline edits.",
  meta: {
    docs: {
      whenToUse: ["Short text that people fix in place, such as a title or a name."],
      avoid: ["A form with many fields: use the shadcn-vue Input."],
      anatomy: `<Editable>
  <EditableArea>
    <EditablePreview />
    <EditableInput />
  </EditableArea>
  <EditableEditTrigger />
  <EditableSubmitTrigger />
  <EditableCancelTrigger />
</Editable>`,
      dataAttributes: [
        { part: "Editable", name: "data-slot", values: "editable" },
        { part: "EditableArea", name: "data-slot", values: "editable-area" },
        { part: "EditablePreview", name: "data-slot", values: "editable-preview" },
        { part: "EditableInput", name: "data-slot", values: "editable-input" },
        { part: "EditableEditTrigger", name: "data-slot", values: "editable-edit-trigger" },
        { part: "EditableSubmitTrigger", name: "data-slot", values: "editable-submit-trigger" },
        { part: "EditableCancelTrigger", name: "data-slot", values: "editable-cancel-trigger" },
        { part: "EditableArea", name: "data-disabled", values: "present when disabled" },
        { part: "EditableArea", name: "data-readonly", values: "present when read only" },
        { part: "EditableArea", name: "data-empty", values: "present when the value is empty" },
        { part: "EditableArea", name: "data-focused", values: "present when focused" },
      ],
      a11y: {
        pattern: "https://reka-ui.com/docs/components/editable",
        keys: [
          {
            key: "Tab",
            description:
              'Moves focus to the field. With `activation-mode="focus"`, this starts editing.',
          },
          {
            key: "Enter",
            description: "Saves the change when `submit-mode` is `enter` or `both`.",
          },
          { key: "Escape", description: "Cancels the change and restores the old value." },
        ],
      },
    },
  },
});

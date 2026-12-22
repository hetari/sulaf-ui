import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "code-editor",
  title: "Code Editor",
  categories: ["inputs"],
  description:
    "A window of code that people type in, colored as they type, with a title and a copy button.",

  meta: {
    docs: {
      whenToUse: [
        "Code that the reader changes, such as a snippet to adjust before copying or a config to fill in.",
      ],
      avoid: [
        "Code that is only read: use the shadcn-vue Code Block.",
        "Running the code and seeing the page it makes: use sandbox.",
      ],
      anatomy: `<CodeEditor v-model="code" language="ts" title="main.ts" />`,
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/",
        keys: [
          {
            key: "Tab",
            description: "Inserts spaces at the caret, or indents the selected lines.",
          },
          { key: "Shift+Tab", description: "Removes one indent." },
          {
            key: "Escape, then Tab or Shift+Tab",
            description: "Moves focus to the next or previous control.",
          },
          { key: "Enter", description: "Starts a new line with the same indent." },
        ],
      },
    },
  },
});

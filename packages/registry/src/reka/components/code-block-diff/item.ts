import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "code-block-diff",
  title: "Code Block Diff",
  categories: ["code"],
  description:
    "An animated diff for the shadcn-vue Code Block, with a stepper to walk through versions like slides.",
  cssVars: {
    light: { "success-foreground": "var(--color-emerald-700)" },
    dark: { "success-foreground": "var(--color-emerald-400)" },
    theme: { "color-success-foreground": "var(--success-foreground)" },
  },
  meta: {
    docs: {
      whenToUse: [
        "Show how code changed, old and new lines in one block, such as in a guide or a talk.",
        "Walk a reader through several versions of one file, step by step.",
      ],
      avoid: [
        "Marking lines of code that did not change: use code-block-highlight.",
        "Code that the reader edits: use code-editor.",
      ],
      anatomy: `<CodeBlockDiff :steps="steps" language="ts">
  <CodeBlockDiffStepper />
  <CodeBlockDiffContent line-numbers />
</CodeBlockDiff>`,
      dataAttributes: [
        { part: "CodeBlockDiff", name: "data-step", values: "the step on screen" },
        { part: "CodeBlockDiffContent", name: "data-variant", values: "default | added | removed" },
        { part: "CodeBlockDiffStepper", name: "data-slot", values: "code-block-diff-stepper" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          {
            key: "Tab",
            description: "Moves to the previous button, the steps and the next button.",
          },
          { key: "ArrowRight / ArrowLeft", description: "Moves focus to another step." },
          { key: "Enter / Space", description: "Shows the focused step, or presses the button." },
        ],
      },
    },
  },
});

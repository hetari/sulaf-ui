import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "code-block-highlight",
  title: "Code Block Highlight",
  categories: ["code"],
  description:
    "Marks some lines of a shadcn-vue Code Block with a tint and a bar, to point the reader at them.",
  cssVars: {
    light: { "info-foreground": "var(--color-blue-700)" },
    dark: { "info-foreground": "var(--color-blue-400)" },
    theme: { "color-info-foreground": "var(--info-foreground)" },
  },
  meta: {
    docs: {
      whenToUse: ["Some lines of a code example matter more than the rest, such as a new setting."],
      avoid: [
        "Old and new code side by side in one block: use code-block-diff.",
        "Words inside a sentence: use highlight.",
      ],
      anatomy: `<CodeBlock>
  <CodeBlockContent line-numbers>
    <CodeBlockHighlight :code="code" language="json" lines="3-5" />
  </CodeBlockContent>
</CodeBlock>`,
      dataAttributes: [{ part: "CodeBlockHighlight", name: "data-highlighted", values: "true" }],
    },
  },
});

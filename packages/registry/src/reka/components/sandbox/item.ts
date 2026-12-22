import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "sandbox",
  title: "Sandbox",
  categories: ["data-display"],
  description:
    "A live HTML, CSS and JavaScript playground: an editor, a sandboxed preview and a console.",

  meta: {
    docs: {
      whenToUse: ["A tutorial or docs page where the reader edits a small page and runs it."],
      avoid: [
        "Code that is edited but not run: use code-editor.",
        "JSX, TypeScript or npm packages: there is no bundler, so they do not run.",
      ],
      anatomy: `<Sandbox v-model:files="files" />`,
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",
        keys: [
          { key: "Tab", description: "Moves into the tab list, then on to its panel." },
          { key: "ArrowLeft or ArrowRight", description: "Opens the previous or next tab." },
          { key: "Home or End", description: "Opens the first or last tab." },
          { key: "Enter or Space", description: "Opens the focused tab in manual activation." },
          { key: "Escape, then Tab", description: "Leaves the editor." },
          { key: "ArrowUp or ArrowDown", description: "Scrolls the focused console." },
        ],
      },
    },
  },
});

import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: [
    "**/node_modules/**",
    "**/dist/**",
    // Generated, and compared byte for byte.
    "skills/rules/00-project.mdc",
    ".github/copilot-instructions.md",
    "skills/sulaf/items.md",
  ],
  singleQuote: false,
  jsxSingleQuote: false,
  sortImports: true,
});

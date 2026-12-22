import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "highlight",
  // Not `registry:style`: the CLI replaces the user's variables with a style's `cssVars`.
  type: "registry:lib",
  title: "Highlight",
  description:
    "Tailwind utilities that mark words with a soft pill or a hand-drawn line. No component, no primitive library.",
  cssVars: {
    light: {
      "info-foreground": "var(--color-blue-700)",
      "success-foreground": "var(--color-emerald-700)",
      "warning-foreground": "var(--color-amber-700)",
    },
    dark: {
      "info-foreground": "var(--color-blue-400)",
      "success-foreground": "var(--color-emerald-400)",
      "warning-foreground": "var(--color-amber-400)",
    },
    theme: {
      "color-info-foreground": "var(--info-foreground)",
      "color-success-foreground": "var(--success-foreground)",
      "color-warning-foreground": "var(--warning-foreground)",
    },
  },
  meta: {
    docs: {
      whenToUse: [
        "A few words or search matches must stand out inside a sentence, on a `<mark>` or any inline element.",
      ],
      avoid: ["A status label next to text: use the shadcn-vue Badge."],
    },
  },
});

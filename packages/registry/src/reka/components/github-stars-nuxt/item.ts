import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "github-stars-nuxt",
  type: "registry:hook",
  title: "GitHub Stars (Nuxt)",
  description:
    "Nuxt-only useGitHubStars composable: SSR-safe fetch with a localStorage cache. Optional companion to github-stars.",
  registryDependencies: ["@sulaf/github-stars"],
  // The files stay components, so they install beside github-stars (ADR-0003, S1).
  files: [
    { path: "useGitHubStarsNuxt.ts", type: "registry:component" },
    { path: "index.ts", type: "registry:component" },
  ],
});

export const item = {
  name: "github-stars",
  type: "registry:component" as const,
  title: "GitHub Stars",
  description: "Animated GitHub star count with fill icon and count-up spring.",
  dependencies: ["@lucide/vue", "@vueuse/core", "motion-v"],
  registryDependencies: ["sliding-number"] as string[],
  files: [
    { path: "src/components/github-stars/GitHubStars.vue", type: "registry:component" as const },
    {
      path: "src/components/github-stars/GitHubStarsNumber.vue",
      type: "registry:component" as const,
    },
    {
      path: "src/components/github-stars/GitHubStarsIcon.vue",
      type: "registry:component" as const,
    },
    {
      path: "src/components/github-stars/GitHubStarsParticles.vue",
      type: "registry:component" as const,
    },
    {
      path: "src/components/github-stars/GitHubStarsLogo.vue",
      type: "registry:component" as const,
    },
    { path: "src/components/github-stars/useGitHubStars.ts", type: "registry:hook" as const },
    { path: "src/components/github-stars/context.ts", type: "registry:lib" as const },
    { path: "src/components/github-stars/index.ts", type: "registry:lib" as const },
    { path: "src/lib/useGitHubStars.ts", type: "registry:hook" as const },
  ],
};

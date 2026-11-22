export const item = {
  name: "sliding-number",
  type: "registry:component" as const,
  title: "Sliding Number",
  description: "A number whose digits roll to their value, each on its own spring.",
  dependencies: ["motion-v"],
  registryDependencies: [] as string[],
  files: [
    {
      path: "src/components/sliding-number/SlidingNumber.vue",
      type: "registry:component" as const,
    },
    {
      path: "src/components/sliding-number/SlidingNumberRoller.vue",
      type: "registry:component" as const,
    },
    {
      path: "src/components/sliding-number/SlidingNumberDigit.vue",
      type: "registry:component" as const,
    },
    { path: "src/components/sliding-number/useSlidingNumber.ts", type: "registry:hook" as const },
    { path: "src/components/sliding-number/index.ts", type: "registry:lib" as const },
  ],
};

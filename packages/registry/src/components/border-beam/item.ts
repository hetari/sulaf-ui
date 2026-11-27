export const item = {
  name: "border-beam",
  type: "registry:component" as const,
  title: "Border Beam",
  description:
    "A conic beam clipped to the border ring — color, length, thickness, speed, and reveal modes.",
  dependencies: ["reka-ui"],
  registryDependencies: [] as string[],
  files: [
    {
      path: "src/components/border-beam/BorderBeam.vue",
      type: "registry:component" as const,
    },
    {
      path: "src/components/border-beam/border-beam.css",
      type: "registry:component" as const,
    },
    {
      path: "src/components/border-beam/useBorderBeam.ts",
      type: "registry:hook" as const,
    },
    {
      path: "src/components/border-beam/types.ts",
      type: "registry:lib" as const,
    },
    { path: "src/components/border-beam/index.ts", type: "registry:lib" as const },
  ],
};

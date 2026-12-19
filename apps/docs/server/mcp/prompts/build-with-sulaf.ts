import { z } from "zod";

export default defineMcpPrompt({
  name: "build-with-sulaf",
  title: "Build UI with Sulaf",
  description: "Build a piece of UI from Sulaf and shadcn-vue components.",
  inputSchema: {
    task: z.string().describe('What to build, such as "a settings page with an avatar upload"'),
  },
  handler: ({ task }) => `Build this in my Vue or Nuxt project: ${task}

1. Read components.json for the aliases and the installed components. If it is missing, stop and tell me to run \`npx shadcn-vue@latest init\`.
2. Call search-items for each part of the UI. Read whenToUse and avoid before you choose. Use shadcn-vue for what Sulaf does not have. For anything shadcn-vue provides, such as a tooltip, hover card or dropdown menu, use shadcn-vue, not a Sulaf CSS utility such as hover-intent.
3. Call get-item for each item you chose. Use only the props, events, slots and exports it lists.
4. Run the install command of each item. Do not paste its source.
5. Write the code. Use semantic colors such as bg-primary, and logical classes such as ms-2 and text-start.
6. Run the type check of the project and fix what it reports.`,
});

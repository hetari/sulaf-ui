<script setup lang="ts">
// The MCP server is on the same host as the registry.
const { registryUrl } = useRuntimeConfig().public;
const command = `claude mcp add --transport http sulaf ${new URL(registryUrl).origin}/mcp`;

const TOOLS = [
  { name: "search-items", text: "Finds an item for a need, and says when to use it." },
  { name: "get-item", text: "Gives the install command, the props and an example." },
  { name: "get-item-example", text: "Gives the code of another example." },
  { name: "search-docs", text: "Searches these docs." },
  { name: "get-docs-page", text: "Gives one docs page as Markdown." },
];
</script>

<template>
  <section
    aria-labelledby="landing-agents"
    class="grid gap-x-12 gap-y-8 md:gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
  >
    <LandingHeading id="landing-agents" class="lg:col-span-2">
      Your coding agent can read the real props
    </LandingHeading>

    <div class="flex min-w-0 flex-col items-start gap-4">
      <p class="max-w-prose text-lg leading-[1.55] text-pretty text-muted-foreground">
        Sulaf has an <span class="text-foreground">MCP server</span>. Its answers come from the
        <span class="text-foreground">source code of each item</span>, in the same release as the
        registry, so your agent does not have to guess an API.
      </p>
      <div dir="ltr" class="w-full min-w-0">
        <DocsCodeBlock :code="command" language="bash" class="my-0 w-full min-w-0" />
      </div>
      <LandingCta to="/docs/getting-started/ai-agents" variant="secondary">
        Set up another agent
      </LandingCta>
    </div>

    <dl class="site-card flex min-w-0 flex-col p-3">
      <div
        v-for="tool in TOOLS"
        :key="tool.name"
        class="grid gap-1 rounded-2xl p-3 odd:bg-muted/40 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4"
      >
        <dt dir="ltr" class="font-mono text-[13px] leading-[1.7]">{{ tool.name }}</dt>
        <dd class="text-sm text-pretty text-muted-foreground">{{ tool.text }}</dd>
      </div>
    </dl>
  </section>
</template>

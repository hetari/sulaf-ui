<script setup lang="ts">
interface RegistryItem {
  dependencies?: string[];
  registryDependencies?: string[];
  files: { path: string }[];
  css?: Record<string, unknown>;
}

const props = defineProps<{
  /** Registry item id: `reka/<name>`, or `<name>` for a shared item. The manual steps come from its built JSON. */
  item: string;
  /** Show only the install command. For the optional items after the first block of a page. */
  compact?: boolean;
}>();

const registryItems = import.meta.glob<RegistryItem>("@sulaf/registry-dist/r/**/*.json", {
  import: "default",
});

const { data } = await useAsyncData(`registry-item:${props.item}`, async () => {
  const key = Object.keys(registryItems).find((path) => path.endsWith(`/r/${props.item}.json`));
  if (!key) return null;
  // The built file also holds every source file. Keep only what this component reads.
  const { dependencies, registryDependencies, files, css } = await registryItems[key]!();
  return {
    dependencies,
    registryDependencies,
    files: files.map(({ path }) => ({ path })),
    css: Boolean(css),
  };
});

const { registryUrl } = useRuntimeConfig().public;
const namespace = JSON.stringify(
  { registries: { "@sulaf": `${registryUrl}/{name}.json` } },
  null,
  2,
);

// Built paths drop the base (`src/<kind>/<name>/…`); the sources live in `src/<base>/<kind>/<name>/`.
const folder = computed(() => {
  const [, kind, name] = data.value?.files[0]?.path.split("/") ?? [];
  const base = props.item.includes("/") ? props.item.split("/")[0] : "shared";
  return `${base}/${kind}/${name}`;
});

const install = computed(() => data.value?.dependencies?.join(" "));
const add = computed(() => data.value?.registryDependencies?.join(" "));
</script>

<template>
  <p v-if="!data" class="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">
    Registry item <code class="font-mono">{{ item }}</code> not found.
  </p>

  <DocTabs v-else default-value="cli">
    <DocTabsList>
      <DocTabsTrigger value="cli">CLI</DocTabsTrigger>
      <DocTabsTrigger value="manual">Manual</DocTabsTrigger>
    </DocTabsList>

    <DocTabsContent value="cli">
      <!-- The page's install command (added at build time) and its notes. -->
      <slot />
      <template v-if="!compact">
        <p class="mt-6 leading-7">
          Or register the Sulaf namespace once in <code class="font-mono">components.json</code>,
          then install by name:
        </p>
        <DocsCodeBlock :code="namespace" language="json" />
        <CodeBlockCommand :code="`npx shadcn-vue@latest add @sulaf/${item}`" />
      </template>
    </DocTabsContent>

    <DocTabsContent value="manual">
      <Steps>
        <template v-if="install">
          <Step>Install the dependencies:</Step>
          <CodeBlockCommand :code="`npm install ${install}`" />
        </template>
        <template v-if="add">
          <Step>Add the components it needs:</Step>
          <CodeBlockCommand :code="`npx shadcn-vue@latest add ${add}`" />
        </template>
        <ManualInstall :folder="folder!" />
        <template v-if="data.css">
          <Step>Add the item's CSS file to your global stylesheet.</Step>
        </template>
        <Step>Update the import paths to match your project.</Step>
      </Steps>
    </DocTabsContent>
  </DocTabs>
</template>

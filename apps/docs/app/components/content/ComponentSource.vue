<script setup lang="ts">
import { resolveDemoSource, resolveItemSource } from "@sulaf/registry/examples";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

import { fixImport } from "~/lib/fix-import";

const props = withDefaults(
  defineProps<{
    name?: string;
    title?: string;
    language?: string;
    collapsible?: boolean;
    class?: HTMLAttributes["class"];
    chromeLessOnMobile?: boolean;
  }>(),
  {
    language: "vue",
    collapsible: true,
  },
);

async function getCode() {
  if (!props.name) return "";

  const itemLoader = resolveItemSource(props.name, props.language);
  if (itemLoader) {
    const rawCode = await itemLoader();
    return fixImport(rawCode as string);
  }

  if (props.language === "vue") {
    const demoLoader = resolveDemoSource(props.name);
    if (demoLoader) {
      return (await demoLoader()) as string;
    }
  }

  return "";
}

const code = await getCode();
</script>

<template>
  <DocsCodeBlock
    v-if="!collapsible"
    :class="cn('relative', props.class)"
    :code
    :language
    :title
    line-numbers
    preview
  />
  <CodeCollapsibleWrapper v-else :class="props.class">
    <DocsCodeBlock :code :language :title line-numbers preview />
  </CodeCollapsibleWrapper>
</template>

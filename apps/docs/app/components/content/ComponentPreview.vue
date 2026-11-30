<script setup lang="ts">
import { resolveDemoComponent } from "@sulaf/registry/examples";
import type { Component, HTMLAttributes } from "vue";

import type { ControlValue } from "~/lib/preview-controls";

const props = defineProps<{
  name: string;
  align?: "center" | "start" | "end";
  description?: string;
  hideCode?: boolean;
  class?: HTMLAttributes["class"];
  customize?: boolean | string;
  replay?: boolean | string;
  customizeTarget?: string;
  values?: Record<string, ControlValue>;
  customizeSlot?: string;
}>();

const loader = resolveDemoComponent(props.name);
const resolvedPath = loader ? `../../../../packages/registry/src/examples/${props.name}.vue` : null;

const Component = loader
  ? defineAsyncComponent(loader as () => Promise<{ default: Component }>)
  : null;
</script>

<template>
  <p v-if="!Component" class="rounded-md border p-4 text-sm text-muted-foreground">
    Component
    <code class="relative rounded-sm bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
      {{ name }}
    </code>
    not found.
  </p>

  <ComponentPreviewTabs
    v-else
    :class="props.class"
    :align
    :hide-code
    :component="Component"
    :component-name="name"
    :resolved-path="resolvedPath"
    :customize
    :replay
    :customize-target
    :values
    :customize-slot="customizeSlot ?? 'Preview'"
  >
    <ComponentSource v-if="!hideCode" :name :collapsible="false" />
  </ComponentPreviewTabs>
</template>

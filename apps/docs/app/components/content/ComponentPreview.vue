<script setup lang="ts">
import type { HTMLAttributes, Component as VueComponent } from "vue";

import { previewVueLoaders, resolvedSourcesConfig } from "~/generated/preview-globs";
import { resolveDemo } from "~/lib/demo-resolution";
import type { ControlValue } from "~/lib/preview-controls";

const props = withDefaults(
  defineProps<{
    name: string;
    align?: "center" | "start" | "end";
    description?: string;
    hideCode?: boolean;
    /** Pass through to ComponentSource; false shows source without blur / View code */
    revealable?: boolean;
    class?: HTMLAttributes["class"];
    /** Show the customize button and live prop panel */
    customize?: boolean;
    /** Show the replay button, which remounts the preview */
    replay?: boolean;
    /** Default prop values for the customize panel */
    values?: Record<string, ControlValue>;
  }>(),
  {
    hideCode: false,
    revealable: true,
    customize: false,
    replay: false,
  },
);

const demo = resolveDemo(props.name, resolvedSourcesConfig, { components: previewVueLoaders });
const resolvedPath = demo?.key ?? null;
const Component = demo
  ? defineAsyncComponent(demo.loadComponent as () => Promise<{ default: VueComponent }>)
  : null;
</script>

<template>
  <p v-if="!Component" class="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">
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
    :values
  >
    <template #default="{ customized }">
      <ComponentSource
        v-if="!hideCode"
        :name="name"
        :revealable="revealable"
        :customized="customized"
      />
    </template>
  </ComponentPreviewTabs>
</template>

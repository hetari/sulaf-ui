<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { type Customization, customizedSource } from "~/lib/customized-source";
import { resolveComponentSourceCode } from "~/lib/resolve-component-source-code";

const props = withDefaults(
  defineProps<{
    name?: string;
    title?: string;
    language?: string;
    class?: HTMLAttributes["class"];
    chromeLessOnMobile?: boolean;
    /** Blur source behind View code; set false to show the full snippet immediately */
    revealable?: boolean;
    /** Values from the preview's customize panel, written into the shown code. */
    customized?: Customization;
  }>(),
  {
    language: "vue",
    revealable: true,
  },
);

// useAsyncData puts the source in the payload, so the browser does not fetch it again.
const { data: code } = await useAsyncData(
  () => `component-source:${props.language}:${props.name ?? ""}`,
  async () => (props.name ? resolveComponentSourceCode(props.name, props.language) : ""),
  { default: () => "" },
);

const shownCode = computed(() =>
  props.customized ? customizedSource(code.value, props.customized) : code.value,
);

const codeBlockProps = computed(() => ({
  code: shownCode.value,
  language: props.language,
  title: props.title,
  lineNumbers: true as const,
  preview: true as const,
}));
</script>

<template>
  <RevealableCodePreview v-if="revealable" :class="props.class">
    <DocsCodeBlock v-bind="codeBlockProps" />
  </RevealableCodePreview>
  <DocsCodeBlock v-else v-bind="codeBlockProps" :class="props.class" />
</template>

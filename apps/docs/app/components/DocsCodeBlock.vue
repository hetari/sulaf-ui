<script setup lang="ts">
import type { CodeBlockLineVariants } from "@sulaf/ui/components/ui/code-block";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeBlockToken,
} from "@sulaf/ui/components/ui/code-block";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";
import { LANGUAGE_PREFIX_RE } from "~~/shared/regexp/surface";

import { getIconForLanguageExtension } from "~/components/Icons";

const props = withDefaults(
  defineProps<{
    code: string;
    language: string;
    title?: string;
    highlights?: number[];
    lineNumbers?: boolean;
    class?: HTMLAttributes["class"];
    /** Inner content only (no border/header), for rare nested layouts. */
    contentOnly?: boolean;
    /** Flush layout under a component preview panel. */
    preview?: boolean;
  }>(),
  {
    lineNumbers: false,
    contentOnly: false,
    preview: false,
  },
);

const lang = computed(() => props.language.replace(LANGUAGE_PREFIX_RE, ""));
const trimmedCode = computed(() => props.code.trimEnd());
const IconExtension = computed(() => getIconForLanguageExtension(lang.value));

const { lines, primeSsrLines } = useDocsHighlightedLines(
  () => trimmedCode.value,
  () => lang.value,
);

if (import.meta.server || useNuxtApp().isHydrating) {
  await primeSsrLines();
}

function lineVariant(index: number): CodeBlockLineVariants["variant"] {
  const lineNumber = index + 1;
  if (props.highlights?.includes(lineNumber)) return "highlighted";
  return "default";
}
</script>

<template>
  <template v-if="contentOnly">
    <DocsCodeBlockContent
      :line-numbers="lineNumbers"
      :class="
        cn(
          preview && 'max-h-100',
          'max-h-96 bg-transparent!',
          '[&]:border-0 [&]:bg-transparent [&]:shadow-none',
          props.class,
        )
      "
    >
      <CodeBlockLine v-for="(line, index) in lines" :key="index" :variant="lineVariant(index)">
        <CodeBlockToken v-for="(token, i) in line" :key="i" :token="token" />
      </CodeBlockLine>
    </DocsCodeBlockContent>
  </template>

  <div
    v-else
    :class="
      cn(
        !preview && 'not-prose my-6 rounded-xl bg-accent p-1 text-foreground first:mt-0',
        !preview && props.class,
      )
    "
  >
    <CodeBlock
      data-docs-code
      :class="
        cn(
          'm-0 overflow-hidden rounded-lg border-0 bg-accent',
          preview && 'my-0',
          preview && props.class,
        )
      "
    >
      <CodeBlockHeader v-if="title">
        <CodeBlockTitle class="flex items-center gap-2 font-mono font-normal">
          <component :is="IconExtension" v-if="IconExtension" class="size-4 opacity-70" />
          {{ title }}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton :value="trimmedCode" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockActions v-else>
        <CodeBlockCopyButton :value="trimmedCode" />
      </CodeBlockActions>
      <DocsCodeBlockContent :line-numbers="lineNumbers" :class="cn(preview && 'max-h-100')">
        <CodeBlockLine v-for="(line, index) in lines" :key="index" :variant="lineVariant(index)">
          <CodeBlockToken v-for="(token, i) in line" :key="i" :token="token" />
        </CodeBlockLine>
      </DocsCodeBlockContent>
    </CodeBlock>
  </div>
</template>

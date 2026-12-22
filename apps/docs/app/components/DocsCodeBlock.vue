<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import type { CodeBlockLineVariants } from "@sulaf/ui/components/ui/code-block";
import {
  CodeBlock,
  CodeBlockActions,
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

/**
 * A box that scrolls up and down takes the swipe that should scroll the page, so on a touch screen
 * a long preview is cut off instead, with a button that shows the rest.
 */
const expanded = ref(false);
/** About what fits in `max-h-100`. */
const isLong = computed(() => props.preview && lines.value.length > 17);
const root = useTemplateRef("root");

async function toggle() {
  expanded.value = !expanded.value;
  await nextTick();
  // Closing it can leave the reader far below the block.
  if (!expanded.value) root.value?.scrollIntoView({ block: "nearest" });
}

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
    ref="root"
    :class="
      cn(
        !preview && 'not-prose my-6 rounded-xl bg-code p-1 text-foreground dark:bg-code first:mt-0',
        !preview && props.class,
      )
    "
  >
    <CodeBlock
      data-docs-code
      :class="
        cn(
          'm-0 overflow-hidden rounded-lg border-0 bg-code dark:bg-code',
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
          <DocsCodeCopyButton :value="trimmedCode" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockActions v-else>
        <DocsCodeCopyButton :value="trimmedCode" />
      </CodeBlockActions>
      <DocsCodeBlockContent
        :line-numbers="lineNumbers"
        :class="
          cn(
            preview && !expanded && 'max-h-100',
            preview && 'pointer-coarse:**:data-reka-scroll-area-viewport:overflow-y-hidden!',
            // Open, it is as tall as the code, so a swipe is all it needs.
            expanded && 'pointer-coarse:**:data-[slot=scroll-area-scrollbar]:hidden',
          )
        "
      >
        <CodeBlockLine v-for="(line, index) in lines" :key="index" :variant="lineVariant(index)">
          <CodeBlockToken v-for="(token, i) in line" :key="i" :token="token" />
        </CodeBlockLine>
      </DocsCodeBlockContent>
      <Button
        v-if="isLong"
        variant="ghost"
        class="hidden h-11 w-full rounded-none border-t text-muted-foreground pointer-coarse:flex"
        :aria-expanded="expanded"
        @click="toggle"
      >
        {{ expanded ? "Show less code" : "Show all code" }}
      </Button>
    </CodeBlock>
  </div>
</template>

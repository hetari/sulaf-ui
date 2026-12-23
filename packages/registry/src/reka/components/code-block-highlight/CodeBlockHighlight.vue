<script setup lang="ts">
import {
  CodeBlockLine,
  CodeBlockToken,
  useHighlightedCode,
} from "@sulaf/ui/components/ui/code-block";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { parseLines } from "./parseLines";
import type { CodeBlockHighlightProps } from "./types";

// One element per line and no wrapper, so attributes and listeners go to each line.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<CodeBlockHighlightProps>(), {
  language: "text",
  lines: undefined,
});

const tokens = useHighlightedCode(
  () => props.code,
  () => props.language,
);
const marked = computed(() => parseLines(props.lines));
</script>

<template>
  <CodeBlockLine
    v-for="(line, index) in tokens"
    :key="index"
    v-bind="$attrs"
    :variant="marked.has(index + 1) ? 'highlighted' : 'default'"
    :data-highlighted="marked.has(index + 1) || undefined"
    :class="
      cn(
        !props.disableAnimation &&
          'transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(.65,0,.25,1)] motion-reduce:transition-none',
        marked.has(index + 1) &&
          'bg-info-foreground/10 shadow-[inset_0.1875rem_0_0_var(--info-foreground)] forced-colors:border-s-2',
        props.class,
      )
    "
  >
    <CodeBlockToken v-for="(token, at) in line" :key="at" :token="token" />
  </CodeBlockLine>
</template>

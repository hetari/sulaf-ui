<script setup lang="ts">
import type { CodeBlockHighlightProps } from "@sulaf/registry/reka/components/code-block-highlight";

const props = withDefaults(defineProps<Omit<CodeBlockHighlightProps, "code">>(), {
  language: "json",
  lines: "5-7",
  disableAnimation: false,
});

const code = `{
  "compilerOptions": {
    "strict": true,
    "jsx": "preserve",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}`;
</script>

<template>
  <CodeBlock class="w-full max-w-xl">
    <CodeBlockHeader>
      <CodeBlockTitle>tsconfig.json</CodeBlockTitle>
      <CodeBlockActions>
        <CodeBlockCopyButton :value="code" class="pointer-coarse:size-11" />
      </CodeBlockActions>
    </CodeBlockHeader>
    <CodeBlockContent line-numbers>
      <CodeBlockHighlight v-bind="props" :code="code" />
    </CodeBlockContent>
  </CodeBlock>
</template>

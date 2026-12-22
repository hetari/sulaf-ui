<script setup lang="ts">
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockToken,
  useHighlightedCode,
} from "@sulaf/ui/components/ui/code-block";
import { ScrollArea, ScrollBar } from "@sulaf/ui/components/ui/scroll-area";
import { Textarea } from "@sulaf/ui/components/ui/textarea";
import { cn } from "@sulaf/ui/lib/utils";

import type { CodeEditorEmits, CodeEditorProps } from "./types";
import { useCodeEditorKeys } from "./useCodeEditorKeys";

const props = withDefaults(defineProps<CodeEditorProps>(), {
  language: "text",
  title: undefined,
  label: undefined,
  copyable: true,
  tabSize: 2,
});
defineEmits<CodeEditorEmits>();
const slots = defineSlots<{
  /** Extra buttons above the code, before the copy button. */
  actions?: () => unknown;
}>();

const code = defineModel<string>({ default: "" });

// The highlighter drops one newline at the end, and the field shows that line.
const lines = useHighlightedCode(
  () => `${code.value}\n`,
  () => props.language,
);

const { onKeydown, onBlur } = useCodeEditorKeys({
  tabSize: () => props.tabSize,
  readonly: () => props.readonly,
});
</script>

<template>
  <CodeBlock
    data-slot="code-editor"
    :data-readonly="props.readonly || undefined"
    :class="
      cn(
        'rounded-xl has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/50 forced-colors:has-[textarea:focus-visible]:outline-2',
        props.class,
      )
    "
  >
    <CodeBlockHeader v-if="props.title || props.copyable || slots.actions" class="border-b py-2">
      <span aria-hidden="true" class="flex shrink-0 gap-1.5">
        <span v-for="dot in 3" :key="dot" class="size-2.5 rounded-full bg-muted-foreground/30" />
      </span>
      <CodeBlockTitle
        v-if="props.title"
        :title="props.title"
        class="ms-1 font-normal text-muted-foreground"
      >
        {{ props.title }}
      </CodeBlockTitle>
      <CodeBlockActions>
        <slot name="actions" />
        <CodeBlockCopyButton v-if="props.copyable" :value="code" class="pointer-coarse:size-11" />
      </CodeBlockActions>
    </CodeBlockHeader>

    <!-- Code reads left to right, so it also starts scrolled to the left in RTL pages. -->
    <ScrollArea
      dir="ltr"
      class="flex min-h-0 flex-1 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
    >
      <!-- The colored text and the field share one box, font and padding, so they line up. -->
      <div
        class="relative w-max min-w-full text-start font-mono text-sm leading-6 [tab-size:2] pointer-coarse:text-base"
      >
        <pre
          aria-hidden="true"
          data-slot="code-editor-highlight"
          class="p-3 pe-6 font-mono"
        ><div v-for="(line, index) in lines" :key="index" class="h-6"><CodeBlockToken
          v-for="(token, at) in line"
          :key="at"
          :token="token"
        /></div></pre>
        <!-- `input`, not `v-model`: the text must be colored while an IME still composes it. -->
        <Textarea
          :model-value="code"
          :readonly="props.readonly"
          :aria-label="props.label ?? props.title ?? 'Code editor'"
          :aria-description="
            props.readonly ? undefined : 'Tab indents. Press Escape, then Tab, to leave.'
          "
          wrap="off"
          spellcheck="false"
          autocapitalize="off"
          autocomplete="off"
          autocorrect="off"
          class="absolute inset-0 field-sizing-fixed size-full min-h-0 resize-none overflow-hidden rounded-none border-0 bg-transparent p-3 pe-6 font-mono text-sm leading-6 whitespace-pre text-transparent caret-foreground shadow-none selection:bg-ring/30 selection:text-transparent focus-visible:ring-0 md:text-sm dark:bg-transparent pointer-coarse:text-base"
          @input="code = ($event.target as HTMLTextAreaElement).value"
          @keydown="onKeydown"
          @blur="onBlur"
        />
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  </CodeBlock>
</template>

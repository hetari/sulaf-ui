<script setup lang="ts">
import type { SourceFile } from "./types";

/** A file of the built registry, or only its template. */
const props = defineProps<{
  file: SourceFile;
  templateOnly?: boolean;
  /** Lines that hold this text are highlighted. */
  mark?: string;
}>();

const code = computed(() => {
  const { content } = props.file;
  const start = props.templateOnly ? content.indexOf("<template>") : 0;
  return content.slice(Math.max(0, start)).trimEnd();
});

const highlights = computed(() =>
  code.value
    .split("\n")
    .flatMap((line, index) => (props.mark && line.includes(props.mark) ? [index + 1] : [])),
);
</script>

<template>
  <figure class="site-card min-w-0 p-3">
    <figcaption class="flex justify-between gap-3 px-2 pb-3 text-xs text-muted-foreground">
      <span dir="ltr" class="truncate font-mono text-foreground">{{ props.file.name }}</span>
      <span class="shrink-0">{{ props.templateOnly ? "Template only" : "Whole file" }}</span>
    </figcaption>
    <div class="min-w-0 overflow-hidden rounded-2xl bg-code">
      <DocsCodeBlock
        :code="code"
        :language="props.file.name.split('.').at(-1) ?? 'ts'"
        :highlights="highlights"
        preview
      />
    </div>
  </figure>
</template>

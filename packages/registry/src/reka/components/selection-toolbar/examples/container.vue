<script setup lang="ts">
import { Bold, Copy, Italic, Underline } from "@lucide/vue";
import { ref } from "vue";

import type { SelectionToolbarProps } from "../types";

const props = withDefaults(defineProps<SelectionToolbarProps>(), {
  open: undefined,
  focusShortcut: "Alt+F10",
});
const article = ref<HTMLElement | null>(null);
</script>

<template>
  <div class="flex max-w-md flex-col gap-4 text-sm">
    <p class="text-muted-foreground">The toolbar ignores text outside the card below.</p>
    <article ref="article" class="rounded-lg border bg-card p-4 leading-relaxed">
      This text is not editable. Select a few words here and click Bold, Italic or Underline. Click
      the same tool again to remove it.
    </article>
    <SelectionToolbar v-bind="props" :container="article">
      <SelectionToolbarItem command="bold" aria-label="Bold"><Bold /></SelectionToolbarItem>
      <SelectionToolbarItem command="italic" aria-label="Italic"><Italic /></SelectionToolbarItem>
      <SelectionToolbarItem command="underline" aria-label="Underline">
        <Underline />
      </SelectionToolbarItem>
      <SelectionToolbarItem command="copy" aria-label="Copy"><Copy /></SelectionToolbarItem>
    </SelectionToolbar>
  </div>
</template>

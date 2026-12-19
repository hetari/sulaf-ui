<script setup lang="ts">
import { Bold, Copy, Italic, LinkIcon, Underline } from "@lucide/vue";
import type { SelectionToolbarProps } from "@sulaf/registry/reka/components/selection-toolbar";
import { ref, useTemplateRef } from "vue";

const props = withDefaults(defineProps<SelectionToolbarProps>(), {
  open: undefined,
  focusShortcut: "Alt+F10",
  avoidCollisions: true,
  loop: true,
  disableAnimation: true,
});

const editor = useTemplateRef<HTMLElement>("editor");
const open = ref(false);

// A link in an editable area does not open on click, so open it with Ctrl or Cmd.
function openLink(event: MouseEvent) {
  const link = (event.target as Element).closest("a");
  if (link && (event.ctrlKey || event.metaKey)) window.open(link.href, "_blank", "noopener");
}
</script>

<template>
  <div class="flex max-w-md flex-col gap-4">
    <div
      ref="editor"
      contenteditable="true"
      spellcheck="false"
      role="textbox"
      aria-multiline="true"
      aria-label="Editable text"
      class="rounded-xl bg-muted/40 p-4 text-sm leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_a]:cursor-pointer [&_a]:text-primary [&_a]:underline"
      @click="openLink"
    >
      Select any part of this text. The toolbar appears at once, with no fade or zoom. Hold Ctrl or
      Cmd and click a link to open it.
    </div>
    <SelectionToolbar v-bind="props" v-model:open="open" :container="editor">
      <SelectionToolbarItem command="bold" aria-label="Bold"><Bold /></SelectionToolbarItem>
      <SelectionToolbarItem command="italic" aria-label="Italic"><Italic /></SelectionToolbarItem>
      <SelectionToolbarItem command="underline" aria-label="Underline">
        <Underline />
      </SelectionToolbarItem>
      <SelectionToolbarSeparator />
      <SelectionToolbarItem command="link" aria-label="Add link"><LinkIcon /></SelectionToolbarItem>
      <SelectionToolbarItem command="copy" aria-label="Copy"><Copy /></SelectionToolbarItem>
    </SelectionToolbar>
  </div>
</template>

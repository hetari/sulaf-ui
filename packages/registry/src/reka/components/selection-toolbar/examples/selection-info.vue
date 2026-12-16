<script setup lang="ts">
import { Copy } from "@lucide/vue";
import { ref } from "vue";

import type { SelectionToolbarProps } from "../types";

const props = withDefaults(defineProps<SelectionToolbarProps>(), {
  open: undefined,
  focusShortcut: "Alt+F10",
});
const text = ref("");

const words = () => text.value.split(" ").filter(Boolean).length;
</script>

<template>
  <div class="flex max-w-md flex-col gap-4 text-sm">
    <p class="leading-relaxed text-muted-foreground">
      Select text to see how many words and characters you picked.
    </p>
    <p class="text-xs tabular-nums">{{ words() }} words, {{ text.length }} characters</p>
    <SelectionToolbar v-bind="props" @selection-change="text = $event">
      <SelectionToolbarItem command="copy" aria-label="Copy"><Copy /></SelectionToolbarItem>
    </SelectionToolbar>
  </div>
</template>

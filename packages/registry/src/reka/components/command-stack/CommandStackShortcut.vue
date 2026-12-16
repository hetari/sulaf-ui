<script setup lang="ts">
import { CommandShortcut } from "@sulaf/ui/components/ui/command";
import type { HTMLAttributes } from "vue";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();
</script>

<template>
  <CommandShortcut data-slot="command-stack-shortcut" :class="props.class">
    <slot />
  </CommandShortcut>
</template>

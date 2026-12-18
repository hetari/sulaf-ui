<script setup lang="ts">
import { CommandStackItem } from "@sulaf/registry/reka/components/command-stack";

defineProps<{ value: string }>();
</script>

<template>
  <CommandStackItem
    :value="value"
    class="h-9 border border-transparent px-3 font-medium data-[highlighted]:border-input data-[highlighted]:bg-input/50"
  >
    <slot />
  </CommandStackItem>
</template>

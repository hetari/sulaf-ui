<script setup lang="ts">
import { CommandStackItem } from "@sulaf/registry/reka/components/command-stack";

defineProps<{ value: string }>();
</script>

<template>
  <CommandStackItem :value="value" class="h-9 px-3 font-medium data-[highlighted]:bg-accent">
    <slot />
  </CommandStackItem>
</template>

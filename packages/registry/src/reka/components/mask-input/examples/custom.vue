<script setup lang="ts">
import type { MaskInputProps } from "@sulaf/registry/reka/components/mask-input";

const props = withDefaults(defineProps<MaskInputProps>(), {
  // Each `#` is one character. The rest of the pattern is the mask.
  mask: () => ({
    pattern: "###-####",
    transform: (value: string) => value.replace(/[^a-z0-9]/gi, "").toUpperCase(),
    validate: (value: string) => value.length === 7,
  }),
  placeholder: "Product code",
  maskPlaceholder: "ABC-1234",
});
</script>

<template>
  <MaskInput v-bind="props" aria-label="Product code" class="max-w-xs" />
</template>

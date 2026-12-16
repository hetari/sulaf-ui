<script setup lang="ts">
import type { MaskInputProps } from "@sulaf/registry/reka/components/mask-input";

const props = withDefaults(defineProps<MaskInputProps>(), {
  mask: "phone",
  placeholder: "Phone number",
});
</script>

<template>
  <MaskInput v-bind="props" aria-label="Phone number" class="max-w-xs" />
</template>

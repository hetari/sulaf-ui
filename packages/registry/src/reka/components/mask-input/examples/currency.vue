<script setup lang="ts">
import type { MaskInputProps } from "@sulaf/registry/reka/components/mask-input";
import { ref } from "vue";

const props = withDefaults(defineProps<MaskInputProps>(), {
  mask: "currency",
  currency: "EUR",
  locale: "de-DE",
  placeholder: "Amount",
});

const unmasked = ref("");
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <MaskInput
      v-bind="props"
      aria-label="Amount"
      @value-change="(_: string, raw: string) => (unmasked = raw)"
    />
    <p class="text-xs text-muted-foreground">Number: {{ unmasked || "none" }}</p>
  </div>
</template>

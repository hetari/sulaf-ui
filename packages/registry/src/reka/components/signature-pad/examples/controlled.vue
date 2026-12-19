<script setup lang="ts">
import type { SignaturePadProps } from "@sulaf/registry/reka/components/signature-pad";
import { shallowRef } from "vue";

const props = defineProps<SignaturePadProps>();

const strokes = shallowRef<string[]>([]);
</script>

<template>
  <SignaturePad v-bind="props" v-model="strokes" class="max-w-md">
    <SignaturePadCanvas />
    <div class="flex items-center justify-between gap-2">
      <p class="text-xs text-muted-foreground tabular-nums">Strokes: {{ strokes.length }}</p>
      <div class="flex gap-1">
        <SignaturePadUndo />
        <SignaturePadClear />
      </div>
    </div>
  </SignaturePad>
</template>

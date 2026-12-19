<script setup lang="ts">
import type { SignaturePadProps } from "@sulaf/registry/reka/components/signature-pad";
import { shallowRef } from "vue";

const props = withDefaults(defineProps<SignaturePadProps>(), { format: "png" });

const image = shallowRef("");
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <SignaturePad
      v-bind="props"
      @draw-end="image = $event"
      @update:model-value="!$event.length && (image = '')"
    />
    <img v-if="image" :src="image" alt="Your signature" class="w-full rounded-xl bg-white" />
    <p v-else class="text-xs text-muted-foreground">The image shows here after a stroke.</p>
  </div>
</template>

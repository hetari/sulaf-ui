<script setup lang="ts">
import type { SignaturePadProps } from "@sulaf/registry/reka/components/signature-pad";
import { shallowRef } from "vue";

const props = withDefaults(defineProps<SignaturePadProps>(), {
  name: "signature",
  required: true,
});

const sent = shallowRef(false);
</script>

<template>
  <form class="flex w-full max-w-md flex-col gap-3" @submit.prevent="sent = true">
    <SignaturePad v-bind="props" @draw-start="sent = false" />
    <Button type="submit" variant="outline" size="sm">Send signature</Button>
    <p v-if="sent" class="text-xs text-muted-foreground">Signature sent.</p>
  </form>
</template>

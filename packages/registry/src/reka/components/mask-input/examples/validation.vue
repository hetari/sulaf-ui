<script setup lang="ts">
import type { MaskInputProps } from "@sulaf/registry/reka/components/mask-input";
import { ref, useId } from "vue";

const props = withDefaults(defineProps<MaskInputProps>(), {
  mask: "date",
  placeholder: "Enter a date",
  validationMode: "onBlur",
});

const invalid = ref(false);
const errorId = useId();

function onValidate(isValid: boolean, unmasked: string) {
  invalid.value = unmasked !== "" && !isValid;
}
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <MaskInput
      v-bind="props"
      :invalid="invalid"
      aria-label="Date"
      :aria-describedby="invalid ? errorId : undefined"
      @validate="onValidate"
    />
    <!-- The line is always there, so the error does not move the field. -->
    <p :id="errorId" class="min-h-4 text-xs text-destructive">
      {{ invalid ? "Enter a real date, like 12/31/2026." : "" }}
    </p>
  </div>
</template>

<script setup lang="ts">
import {
  MASK_PATTERNS,
  applyMask,
  getUnmaskedValue,
} from "@sulaf/registry/reka/components/mask-input";
import type { MaskInputProps, MaskPatternKey } from "@sulaf/registry/reka/components/mask-input";
import { ref } from "vue";

const props = withDefaults(defineProps<MaskInputProps>(), { mask: "date" });

const keys: MaskPatternKey[] = [
  "phone",
  "ssn",
  "date",
  "time",
  "creditCard",
  "creditCardExpiry",
  "creditCardCvc",
  "zipCode",
  "zipCodeExtended",
  "canadianPostalCode",
  "currency",
  "percentage",
  "licensePlate",
  "ipv4",
  "macAddress",
  "isbn",
  "ein",
  "iban",
];

const mask = ref<MaskPatternKey>(typeof props.mask === "string" ? props.mask : "date");
const masked = ref("");
const unmasked = ref("");

/** Keeps the typed characters and masks them again with the new preset. */
function select(key: MaskPatternKey) {
  const { pattern, transform } = MASK_PATTERNS[key];
  unmasked.value = getUnmaskedValue({ value: unmasked.value, transform });
  masked.value = applyMask({ value: unmasked.value, pattern, mask: key });
  mask.value = key;
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-4">
    <div class="flex flex-wrap gap-2">
      <Button
        v-for="key in keys"
        :key="key"
        size="sm"
        :variant="mask === key ? 'default' : 'outline'"
        :aria-pressed="mask === key"
        @click="select(key)"
      >
        {{ key }}
      </Button>
    </div>
    <MaskInput
      v-bind="props"
      :key="mask"
      v-model="masked"
      :mask="mask"
      aria-label="Masked value"
      @value-change="(_: string, raw: string) => (unmasked = raw)"
    />
    <p class="text-xs text-muted-foreground">Masked: {{ masked }} · Unmasked: {{ unmasked }}</p>
  </div>
</template>

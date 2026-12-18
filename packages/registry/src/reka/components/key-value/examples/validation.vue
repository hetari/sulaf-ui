<script setup lang="ts">
import type { KeyValueProps } from "@sulaf/registry/reka/components/key-value";
import { createKeyValuePair } from "@sulaf/registry/reka/components/key-value";
import { ref } from "vue";

const props = withDefaults(defineProps<KeyValueProps>(), {
  maxItems: 4,
  validateKey: (key: string) =>
    key === key.toUpperCase() && !key.includes(" ")
      ? undefined
      : "Use capital letters and no spaces",
  validateValue: (value: string) => (value.length > 40 ? "Keep it under 40 characters" : undefined),
});

const pairs = ref([
  createKeyValuePair("log level", "debug"),
  createKeyValuePair("API_REGION", "eu-west-1"),
]);
</script>

<template>
  <KeyValue v-bind="props" v-model="pairs" class="max-w-lg">
    <KeyValueList>
      <KeyValueItem v-for="pair in pairs" :key="pair.id" :pair="pair">
        <KeyValueKeyInput placeholder="KEY" />
        <KeyValueValueInput placeholder="Value" />
        <KeyValueRemove />
        <KeyValueError field="key" />
        <KeyValueError field="value" />
      </KeyValueItem>
    </KeyValueList>
    <KeyValueAdd class="self-start" />
  </KeyValue>
</template>

<script setup lang="ts">
import type { KeyValueProps } from "@sulaf/registry/reka/components/key-value";
import { createKeyValuePair } from "@sulaf/registry/reka/components/key-value";
import { ref } from "vue";

const props = withDefaults(defineProps<KeyValueProps>(), {
  trim: true,
  stripQuotes: true,
  disableAnimation: true,
});

const pairs = ref([createKeyValuePair("API_URL", "https://api.example.com"), createKeyValuePair()]);
</script>

<template>
  <KeyValue v-bind="props" v-model="pairs" class="max-w-lg">
    <KeyValueList>
      <KeyValueItem v-for="pair in pairs" :key="pair.id" :pair="pair">
        <KeyValueKeyInput placeholder="Key" />
        <KeyValueValueInput placeholder="Value" />
        <KeyValueRemove />
        <KeyValueError field="key" />
        <KeyValueError field="value" />
      </KeyValueItem>
    </KeyValueList>
    <KeyValueAdd class="self-start" />
    <p class="text-muted-foreground text-xs">
      Add or remove a pair to see the list change at once.
    </p>
  </KeyValue>
</template>

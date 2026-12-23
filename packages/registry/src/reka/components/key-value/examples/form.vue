<script setup lang="ts">
import type { KeyValueProps } from "@sulaf/registry/reka/components/key-value";
import { createKeyValuePair } from "@sulaf/registry/reka/components/key-value";
import { Button } from "@sulaf/ui/components/ui/button";
import { ref } from "vue";

const props = withDefaults(defineProps<KeyValueProps>(), { name: "env" });

const pairs = ref([createKeyValuePair("NODE_ENV", "production")]);
const sent = ref("");

function onSubmit(event: Event) {
  sent.value = String(new FormData(event.target as HTMLFormElement).get(props.name));
}
</script>

<template>
  <form class="flex max-w-lg flex-col gap-3" @submit.prevent="onSubmit">
    <KeyValue v-bind="props" v-model="pairs">
      <KeyValueList>
        <KeyValueItem v-for="pair in pairs" :key="pair.id" :pair="pair">
          <KeyValueKeyInput placeholder="Key" />
          <KeyValueValueInput placeholder="Value" />
          <KeyValueRemove />
          <KeyValueError field="key" />
        </KeyValueItem>
      </KeyValueList>
      <KeyValueAdd class="self-start" />
    </KeyValue>
    <Button type="submit" size="sm" class="self-start">Save pairs</Button>
    <p v-if="sent" class="text-muted-foreground text-xs break-all">
      Sent: {{ props.name }}={{ sent }}
    </p>
  </form>
</template>

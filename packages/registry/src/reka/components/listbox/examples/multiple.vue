<script setup lang="ts">
import type { ListboxProps } from "@sulaf/registry/reka/components/listbox";
import { ref } from "vue";

const props = withDefaults(defineProps<ListboxProps>(), { multiple: true });

const selected = ref<string[]>(["email"]);
const channels = [
  { value: "email", label: "Email" },
  { value: "sms", label: "SMS" },
  { value: "push", label: "Push" },
  { value: "slack", label: "Slack" },
];
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <Listbox v-bind="props" v-model="selected">
      <ListboxContent>
        <ListboxItem v-for="channel in channels" :key="channel.value" :value="channel.value">
          {{ channel.label }}
        </ListboxItem>
      </ListboxContent>
    </Listbox>
    <p class="text-muted-foreground text-xs">Selected: {{ selected.join(", ") || "none" }}</p>
  </div>
</template>

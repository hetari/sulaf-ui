<script setup lang="ts">
import type { ListboxProps } from "@sulaf/registry/reka/components/listbox";
import { ref } from "vue";

const props = withDefaults(defineProps<ListboxProps>(), { multiple: true });

const selected = ref<string[]>(["email"]);
const channels = ["email", "sms", "push", "slack"];
</script>

<template>
  <div class="flex w-full max-w-xs flex-col gap-2">
    <Listbox v-bind="props" v-model="selected">
      <ListboxContent>
        <ListboxItem v-for="channel in channels" :key="channel" :value="channel">
          {{ channel }}
        </ListboxItem>
      </ListboxContent>
    </Listbox>
    <p class="text-muted-foreground text-xs">Selected: {{ selected.join(", ") || "none" }}</p>
  </div>
</template>

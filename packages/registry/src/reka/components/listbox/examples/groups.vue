<script setup lang="ts">
import type { ListboxProps } from "@sulaf/registry/reka/components/listbox";

const props = defineProps<ListboxProps>();

const groups = [
  { label: "Fruits", items: ["Apple", "Banana", "Cherry"] },
  { label: "Vegetables", items: ["Carrot", "Leek", "Pea"] },
];
</script>

<template>
  <Listbox v-bind="props" class="max-w-xs">
    <ListboxContent>
      <ListboxGroup v-for="group in groups" :key="group.label">
        <ListboxGroupLabel>{{ group.label }}</ListboxGroupLabel>
        <ListboxItem v-for="item in group.items" :key="item" :value="item">{{ item }}</ListboxItem>
      </ListboxGroup>
    </ListboxContent>
  </Listbox>
</template>

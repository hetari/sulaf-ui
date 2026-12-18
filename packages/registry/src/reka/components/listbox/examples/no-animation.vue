<script setup lang="ts">
import type { ListboxProps } from "@sulaf/registry/reka/components/listbox";

const props = withDefaults(defineProps<ListboxProps>(), {
  defaultValue: "vue",
  disableAnimation: true,
});

const frameworks = [
  { value: "vue", label: "Vue" },
  { value: "nuxt", label: "Nuxt" },
  { value: "svelte", label: "Svelte" },
];
</script>

<template>
  <Listbox v-bind="props" class="max-w-xs">
    <ListboxContent>
      <ListboxItem v-for="item in frameworks" :key="item.value" :value="item.value">
        {{ item.label }}
      </ListboxItem>
    </ListboxContent>
  </Listbox>
</template>

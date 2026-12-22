<script setup lang="ts">
import type { ListboxProps } from "@sulaf/registry/reka/components/listbox";
import { computed, ref } from "vue";

const props = defineProps<ListboxProps>();

const countries = ["Egypt", "France", "Germany", "Japan", "Kenya", "Norway", "Peru"];
const search = ref("");
const results = computed(() =>
  countries.filter((country) => country.toLowerCase().includes(search.value.toLowerCase())),
);
</script>

<template>
  <Listbox v-bind="props" class="max-w-xs">
    <ListboxFilter v-model="search" placeholder="Search country" aria-label="Search country" />
    <ListboxContent>
      <ListboxItem v-for="country in results" :key="country" :value="country">
        {{ country }}
      </ListboxItem>
      <p v-if="!results.length" class="text-muted-foreground p-2 text-center text-xs">
        No countries match “{{ search }}”
      </p>
    </ListboxContent>
  </Listbox>
</template>

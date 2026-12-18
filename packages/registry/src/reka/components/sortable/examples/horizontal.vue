<script setup lang="ts">
import type { SortableProps } from "@sulaf/registry/reka/components/sortable";
import { ref } from "vue";

const props = withDefaults(defineProps<SortableProps>(), { orientation: "horizontal" });

const tags = ref(["Vue", "Nuxt", "Reka UI", "Tailwind", "VueUse"]);
</script>

<template>
  <Sortable v-bind="props" v-model="tags">
    <SortableContent>
      <SortableItem
        v-for="tag in tags"
        :key="tag"
        :value="tag"
        class="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm"
      >
        {{ tag }}
      </SortableItem>
    </SortableContent>
    <SortableOverlay v-slot="{ value }">
      <div class="bg-secondary text-secondary-foreground rounded-full px-3 py-1 text-sm shadow-lg">
        {{ value }}
      </div>
    </SortableOverlay>
  </Sortable>
</template>

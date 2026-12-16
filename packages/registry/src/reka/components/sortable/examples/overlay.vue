<script setup lang="ts">
import type { SortableProps } from "@sulaf/registry/reka/components/sortable";
import { ref } from "vue";

const props = withDefaults(defineProps<SortableProps>(), { orientation: "vertical" });

const tasks = ref(["Design the layout", "Build the component", "Write the docs", "Ship it"]);
</script>

<template>
  <Sortable v-bind="props" v-model="tasks">
    <SortableContent class="w-full max-w-sm">
      <SortableItem
        v-for="task in tasks"
        :key="task"
        :value="task"
        class="bg-card rounded-md border p-3 text-sm"
      >
        {{ task }}
      </SortableItem>
    </SortableContent>
    <SortableOverlay v-slot="{ value }">
      <div class="bg-card rounded-md border p-3 text-sm shadow-lg">{{ value }}</div>
    </SortableOverlay>
  </Sortable>
</template>

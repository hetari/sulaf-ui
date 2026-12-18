<script setup lang="ts">
import { GripVertical } from "@lucide/vue";
import type { SortableProps } from "@sulaf/registry/reka/components/sortable";
import { ref } from "vue";

type Task = { id: string; name: string };

const props = withDefaults(defineProps<SortableProps>(), {
  orientation: "vertical",
  disableAnimation: true,
  getItemValue: (task: unknown) => (task as Task).id,
  getItemLabel: (task: unknown) => (task as Task).name,
});

const tasks = ref<Task[]>([
  { id: "design", name: "Design the layout" },
  { id: "build", name: "Build the component" },
  { id: "docs", name: "Write the docs" },
  { id: "ship", name: "Ship it" },
]);

const getName = (id?: string | number) => tasks.value.find((task) => task.id === id)?.name;
</script>

<template>
  <Sortable v-bind="props" v-model="tasks">
    <SortableContent class="w-full max-w-sm">
      <SortableItem
        v-for="task in tasks"
        :key="task.id"
        :value="task.id"
        class="bg-card flex items-center gap-2 rounded-md border p-2 text-sm"
      >
        <SortableItemHandle class="text-muted-foreground">
          <GripVertical class="size-4" />
        </SortableItemHandle>
        {{ task.name }}
      </SortableItem>
    </SortableContent>
    <SortableOverlay v-slot="{ value }">
      <div class="bg-card flex items-center gap-2 rounded-md border p-2 text-sm shadow-lg">
        <span class="text-muted-foreground"><GripVertical class="size-4" /></span>
        {{ getName(value) }}
      </div>
    </SortableOverlay>
  </Sortable>
</template>

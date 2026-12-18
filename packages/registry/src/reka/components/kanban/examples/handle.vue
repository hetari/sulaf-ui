<script setup lang="ts">
import { GripVertical } from "@lucide/vue";
import type { KanbanProps } from "@sulaf/registry/reka/components/kanban";
import { ref } from "vue";

type Task = { id: string; name: string };

const titles: Record<string, string> = { todo: "To do", doing: "In progress", done: "Done" };

const props = withDefaults(defineProps<KanbanProps>(), {
  getItemValue: (task: unknown) => (task as Task).id,
  getItemLabel: (task: unknown) => (task as Task).name,
});

const columns = ref<Record<string, Task[]>>({
  todo: [
    { id: "design", name: "Design the layout" },
    { id: "api", name: "Plan the API" },
    { id: "icons", name: "Draw the icons" },
  ],
  doing: [
    { id: "build", name: "Build the component" },
    { id: "motion", name: "Tune the animation" },
  ],
  done: [{ id: "research", name: "Read the docs" }],
});

const getName = (id?: string | number) =>
  Object.values(columns.value)
    .flat()
    .find((task) => task.id === id)?.name;
</script>

<template>
  <Kanban
    v-bind="props"
    v-model="columns"
    :get-column-label="(column: string) => titles[column] ?? column"
  >
    <KanbanBoard class="w-full max-w-3xl flex-col items-stretch sm:flex-row sm:items-start">
      <KanbanColumn v-for="(tasks, column) in columns" :key="column" :value="String(column)">
        <div class="flex items-center justify-between gap-2 px-1 text-sm font-medium">
          {{ titles[column] }}
          <KanbanColumnHandle
            class="text-muted-foreground"
            :aria-label="`Move the ${titles[column]} column`"
          >
            <GripVertical class="size-4" />
          </KanbanColumnHandle>
        </div>
        <KanbanItem
          v-for="task in tasks"
          :key="task.id"
          :value="task.id"
          class="bg-card flex items-center gap-2 rounded-md border p-2 text-sm"
        >
          <KanbanItemHandle class="text-muted-foreground" :aria-label="`Move ${task.name}`">
            <GripVertical class="size-4" />
          </KanbanItemHandle>
          {{ task.name }}
        </KanbanItem>
      </KanbanColumn>
    </KanbanBoard>
    <KanbanOverlay v-slot="{ value, type }">
      <div
        v-if="type === 'column'"
        class="bg-muted flex h-full flex-col rounded-lg border p-3 text-sm font-medium shadow-lg"
      >
        {{ titles[String(value)] }}
      </div>
      <div v-else class="bg-card rounded-md border p-2 text-sm shadow-lg">
        {{ getName(value) }}
      </div>
    </KanbanOverlay>
  </Kanban>
</template>

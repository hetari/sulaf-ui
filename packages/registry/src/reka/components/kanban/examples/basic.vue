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
    { id: "a11y", name: "Check the keys" },
    { id: "tokens", name: "Pick the colors" },
    { id: "icons", name: "Draw the icons" },
    { id: "empty", name: "Design the empty state" },
    { id: "rtl", name: "Check right to left" },
    { id: "mobile", name: "Test on a phone" },
    { id: "dark", name: "Check dark mode" },
    { id: "errors", name: "Write error messages" },
    { id: "demo", name: "Record a demo" },
  ],
  doing: [
    { id: "build", name: "Build the component" },
    { id: "motion", name: "Tune the animation" },
    { id: "touch", name: "Add touch support" },
    { id: "scroll", name: "Scroll long columns" },
    { id: "announce", name: "Write announcements" },
    { id: "types", name: "Export the types" },
    { id: "review", name: "Review the code" },
  ],
  done: [
    { id: "research", name: "Read the docs" },
    { id: "repo", name: "Set up the repo" },
    { id: "compare", name: "Compare libraries" },
    { id: "sketch", name: "Sketch the parts" },
    { id: "name", name: "Name the props" },
  ],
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
          <KanbanColumnHandle class="text-muted-foreground">
            <GripVertical class="size-4" />
          </KanbanColumnHandle>
        </div>
        <ScrollArea
          class="flex max-h-72 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
        >
          <div class="flex flex-col gap-2 p-1">
            <KanbanItem
              v-for="task in tasks"
              :key="task.id"
              :value="task.id"
              class="bg-card flex items-center gap-2 rounded-md border p-2 text-sm"
            >
              {{ task.name }}
            </KanbanItem>
          </div>
        </ScrollArea>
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

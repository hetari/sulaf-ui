<script setup lang="ts">
import { GripVertical } from "@lucide/vue";

type Job = { id: string; name: string; due: string };

const jobs = shallowRef<Job[]>([
  { id: "218", name: "Linen blazer, Omar", due: "Tue" },
  { id: "221", name: "Hem two trousers", due: "Wed" },
  { id: "219", name: "Silk lining, Dana", due: "Thu" },
]);

const getValue = (job: unknown) => (job as Job).id;
const getLabel = (job: unknown) => (job as Job).name;
const find = (id?: string | number) => jobs.value.find((job) => job.id === id);
</script>

<template>
  <Sortable v-model="jobs" :get-item-value="getValue" :get-item-label="getLabel">
    <SortableContent class="flex w-full max-w-sm flex-col gap-1">
      <SortableItem
        v-for="job in jobs"
        :key="job.id"
        :value="job.id"
        class="flex items-center gap-2 rounded-xl bg-background p-2 text-sm shadow-xs dark:bg-accent"
      >
        <SortableItemHandle class="text-muted-foreground">
          <GripVertical class="size-4" />
        </SortableItemHandle>
        <bdi class="min-w-0 flex-1 truncate">{{ job.name }}</bdi>
        <span class="text-xs text-muted-foreground">{{ job.due }}</span>
      </SortableItem>
    </SortableContent>
    <SortableOverlay v-slot="{ value }">
      <div class="flex items-center gap-2 rounded-xl border bg-popover p-2 text-sm shadow-lg">
        <GripVertical class="size-4 text-muted-foreground" />
        <bdi class="truncate">{{ find(value)?.name }}</bdi>
      </div>
    </SortableOverlay>
  </Sortable>
</template>

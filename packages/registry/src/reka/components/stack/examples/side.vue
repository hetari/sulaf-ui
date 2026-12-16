<script setup lang="ts">
import type { StackProps } from "..";

const props = withDefaults(defineProps<StackProps>(), {
  side: "bottom",
  itemCount: 3,
  gap: 8,
  scale: 0.05,
  offset: 10,
  expandOnHover: true,
});

const items = [
  { title: "Notification 1", body: "Your deployment was successful" },
  { title: "Notification 2", body: "New message from John Doe" },
  { title: "Notification 3", body: "Update available for your app" },
];
</script>

<template>
  <div class="grid h-80 w-full grid-cols-2 gap-8">
    <div class="flex items-end pb-4">
      <Stack v-bind="props" side="top" class="w-full">
        <StackItem v-for="item in items" :key="item.title">
          <h4 class="text-sm font-semibold">{{ item.title }}</h4>
          <p class="mt-2 text-sm text-muted-foreground">{{ item.body }}</p>
        </StackItem>
      </Stack>
    </div>
    <div class="flex items-start pt-4">
      <Stack v-bind="props" side="bottom" class="w-full">
        <StackItem v-for="item in items" :key="item.title">
          <h4 class="text-sm font-semibold">{{ item.title }}</h4>
          <p class="mt-2 text-sm text-muted-foreground">{{ item.body }}</p>
        </StackItem>
      </Stack>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { StackProps } from "@sulaf/registry/reka/components/stack";

const props = withDefaults(defineProps<StackProps>(), {
  // Vue turns an absent boolean into `false`, which would keep the stack closed.
  expanded: undefined,
  side: "bottom",
  itemCount: 3,
  gap: 8,
  scale: 0.05,
  offset: 10,
  expandOnHover: true,
  disableAnimation: true,
});

const notifications = [
  { title: "Notification 1", body: "Your deployment was successful" },
  { title: "Notification 2", body: "New message from John Doe" },
  { title: "Notification 3", body: "Update available for your app" },
];
</script>

<template>
  <div class="flex h-80 w-full items-start justify-center pt-4">
    <Stack v-bind="props" class="w-full max-w-sm">
      <StackItem v-for="item in notifications" :key="item.title">
        <h4 class="text-sm font-semibold">{{ item.title }}</h4>
        <p class="mt-2 text-sm text-muted-foreground">{{ item.body }}</p>
      </StackItem>
    </Stack>
  </div>
</template>

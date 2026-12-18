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
});

const items = [
  { title: "Notification 1", body: "Your deployment was successful" },
  { title: "Notification 2", body: "New message from John Doe" },
  { title: "Notification 3", body: "Update available for your app" },
];
</script>

<template>
  <div class="grid h-80 w-full grid-cols-2 gap-8">
    <div
      v-for="side in ['top', 'bottom'] as const"
      :key="side"
      class="flex"
      :class="side === 'top' ? 'items-end pb-4' : 'items-start pt-4'"
    >
      <Stack v-bind="props" :side="side" class="w-full">
        <StackItem v-for="item in items" :key="item.title">
          <h4 class="text-sm font-semibold">{{ item.title }}</h4>
          <p class="mt-2 text-sm text-muted-foreground">{{ item.body }}</p>
        </StackItem>
      </Stack>
    </div>
  </div>
</template>

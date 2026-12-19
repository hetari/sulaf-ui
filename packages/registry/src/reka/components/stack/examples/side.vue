<script setup lang="ts">
import type { StackProps } from "@sulaf/registry/reka/components/stack";

const props = withDefaults(defineProps<StackProps>(), {
  // Vue turns an absent boolean into `false`, which would keep the stack closed.
  expanded: undefined,
  side: "bottom",
  itemCount: 3,
  gap: 10,
  scale: 0.05,
  offset: 14,
  expandOnHover: true,
});

const items = [
  { title: "Deployment finished", body: "web-app is live in production" },
  { title: "New comment", body: "Lina replied on the pricing draft" },
  { title: "Update available", body: "Version 2.4.1 is ready to install" },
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
          <h4 class="text-sm font-medium">{{ item.title }}</h4>
          <p class="mt-1 text-sm text-muted-foreground">{{ item.body }}</p>
        </StackItem>
      </Stack>
    </div>
  </div>
</template>

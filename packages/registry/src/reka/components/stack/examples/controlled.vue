<script setup lang="ts">
import type { StackProps } from "@sulaf/registry/reka/components/stack";
import { ref } from "vue";

const props = withDefaults(defineProps<StackProps>(), {
  side: "bottom",
  itemCount: 3,
  gap: 8,
  scale: 0.05,
  offset: 10,
  expandOnHover: false,
});

const expanded = ref(false);
const items = [
  { title: "Notification 1", body: "Your deployment was successful" },
  { title: "Notification 2", body: "New message from John Doe" },
  { title: "Notification 3", body: "Update available for your app" },
];
</script>

<template>
  <div class="flex h-80 w-full flex-col items-center gap-6 pt-4">
    <Button variant="outline" size="sm" @click="expanded = !expanded">
      {{ expanded ? "Collapse" : "Expand" }}
    </Button>
    <Stack v-bind="props" v-model:expanded="expanded" class="w-full max-w-sm">
      <StackItem v-for="item in items" :key="item.title">
        <h4 class="text-sm font-semibold">{{ item.title }}</h4>
        <p class="mt-2 text-sm text-muted-foreground">{{ item.body }}</p>
      </StackItem>
    </Stack>
  </div>
</template>

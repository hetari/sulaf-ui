<script setup lang="ts">
import type { StackProps } from "@sulaf/registry/reka/components/stack";
import { ref } from "vue";

const props = withDefaults(defineProps<StackProps>(), {
  side: "bottom",
  itemCount: 3,
  gap: 10,
  scale: 0.05,
  offset: 14,
  expandOnHover: false,
});

const expanded = ref(false);
const items = [
  { title: "Deployment finished", body: "web-app is live in production" },
  { title: "New comment", body: "Lina replied on the pricing draft" },
  { title: "Update available", body: "Version 2.4.1 is ready to install" },
];
</script>

<template>
  <div class="flex h-80 w-full flex-col items-center gap-6 pt-4">
    <Button variant="outline" size="sm" @click="expanded = !expanded">
      {{ expanded ? "Collapse" : "Expand" }}
    </Button>
    <Stack v-bind="props" v-model:expanded="expanded" class="w-full max-w-sm">
      <StackItem v-for="item in items" :key="item.title">
        <h4 class="text-sm font-medium">{{ item.title }}</h4>
        <p class="mt-1 text-sm text-muted-foreground">{{ item.body }}</p>
      </StackItem>
    </Stack>
  </div>
</template>

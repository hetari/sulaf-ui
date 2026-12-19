<script setup lang="ts">
import type { StackProps } from "@sulaf/registry/reka/components/stack";
import { ref } from "vue";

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

const messages = [
  { title: "Update available", body: "Version 2.4.1 is ready to install" },
  { title: "New comment", body: "Lina replied on the pricing draft" },
  { title: "Deployment finished", body: "web-app is live in production" },
];
// The messages repeat, so each item keeps its own number as the key.
const message = (id: number) => messages[(id - 1) % messages.length]!;

const items = ref([3, 2, 1]);
let last = 3;

function add() {
  last += 1;
  items.value.unshift(last);
}
</script>

<template>
  <div class="flex h-96 w-full flex-col items-center gap-10 pt-4">
    <div class="flex gap-2">
      <Button variant="outline" size="sm" @click="add">Add</Button>
      <Button variant="outline" size="sm" :disabled="!items.length" @click="items.shift()">
        Remove
      </Button>
    </div>
    <Stack v-bind="props" class="w-full max-w-sm">
      <StackItem v-for="item in items" :key="item">
        <h4 class="text-sm font-medium">{{ message(item).title }}</h4>
        <p class="mt-1 text-sm text-muted-foreground">{{ message(item).body }}</p>
      </StackItem>
    </Stack>
  </div>
</template>

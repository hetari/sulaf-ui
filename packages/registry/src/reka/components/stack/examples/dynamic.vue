<script setup lang="ts">
import type { StackProps } from "@sulaf/registry/reka/components/stack";
import { ref } from "vue";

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
        <h4 class="text-sm font-semibold">Notification {{ item }}</h4>
        <p class="mt-2 text-sm text-muted-foreground">Your deployment was successful</p>
      </StackItem>
    </Stack>
  </div>
</template>

<script setup lang="ts">
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";

const props = withDefaults(defineProps<CardGroupProps>(), {
  expandOnHover: true,
  disableAnimation: true,
  selectable: true,
});

const notes = [
  {
    title: "Groceries",
    text: "Oat milk, lemons, rice",
    tone: "chart-2",
  },
  {
    title: "Call back",
    text: "The landlord, before 5 pm",
    tone: "chart-4",
  },
  {
    title: "Today",
    text: "Send the invoice to Noor",
    tone: "chart-1",
  },
] as const;
</script>

<template>
  <CardGroup v-bind="props">
    <CardGroupCard
      v-for="note in notes"
      :key="note.title"
      :tone="note.tone"
      class="justify-end gap-0"
    >
      <p class="text-sm font-medium">{{ note.title }}</p>
      <p class="text-xs text-muted-foreground">{{ note.text }}</p>
    </CardGroupCard>
  </CardGroup>
</template>

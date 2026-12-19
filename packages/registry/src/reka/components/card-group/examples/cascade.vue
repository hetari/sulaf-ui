<script setup lang="ts">
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";
import { Badge } from "@sulaf/ui/components/ui/badge";

const props = withDefaults(defineProps<CardGroupProps>(), {
  variant: "cascade",
  gap: 32,
  expandedGap: 64,
  expandOnHover: true,
  selectable: true,
});

const posts = [
  {
    stage: "Draft",
    title: "Pricing page copy",
    author: "Omar Said",
    initials: "OS",
    tone: "chart-4",
  },
  {
    stage: "In review",
    title: "Spring release notes",
    author: "Noor Ali",
    initials: "NA",
    tone: "chart-2",
  },
  {
    stage: "Published",
    title: "How we cut build times",
    author: "Brhoom",
    initials: "LH",
    tone: "chart-1",
  },
] as const;
</script>

<template>
  <CardGroup v-bind="props">
    <CardGroupCard v-for="post in posts" :key="post.stage" :tone="post.tone" class="p-3">
      <Badge variant="secondary" class="bg-background/70">{{ post.stage }}</Badge>
      <p class="text-sm font-medium text-balance">{{ post.title }}</p>
      <div class="flex items-center gap-2">
        <span
          aria-hidden="true"
          class="flex size-6 shrink-0 items-center justify-center rounded-full bg-background/70 text-xs"
        >
          {{ post.initials }}
        </span>
        <span class="truncate text-xs text-muted-foreground">{{ post.author }}</span>
      </div>
    </CardGroupCard>
  </CardGroup>
</template>

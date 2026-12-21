<script setup lang="ts">
import { CodeIcon, LayoutIcon, ServerIcon } from "@lucide/vue";
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";
import { Button } from "@sulaf/ui/components/ui/button";
import { syncRef } from "@vueuse/core";
import { ref, toRef } from "vue";

const props = withDefaults(defineProps<CardGroupProps>(), {
  expandOnHover: false,
  selectable: true,
});

// The button and the preview control both set it.
const expanded = ref(false);
syncRef(toRef(props, "expanded"), expanded, { direction: "ltr" });
const layers = [
  {
    name: "Data",
    detail: "Tables, queries and cache",
    tone: "chart-2",
  },
  {
    name: "Logic",
    detail: "Rules, jobs and webhooks",
    tone: "chart-4",
  },
  {
    name: "Interface",
    detail: "Pages, forms and charts",
    tone: "chart-1",
  },
] as const;
</script>

<template>
  <div class="flex w-full flex-col items-center gap-2">
    <Button variant="outline" size="sm" :aria-pressed="expanded" @click="expanded = !expanded">
      Spread layers
    </Button>
    <CardGroup v-bind="props" :expanded="expanded" class="w-full">
      <CardGroupCard v-for="layer in layers" :key="layer.name" :tone="layer.tone">
        <div class="flex size-10 items-center justify-center rounded-xl bg-background/70">
          <ServerIcon v-if="layer.name === 'Data'" class="size-5" />
          <CodeIcon v-else-if="layer.name === 'Logic'" class="size-5" />
          <LayoutIcon v-else class="size-5" />
        </div>
        <div>
          <p class="text-sm font-medium">{{ layer.name }}</p>
          <p class="text-xs text-muted-foreground">{{ layer.detail }}</p>
        </div>
      </CardGroupCard>
    </CardGroup>
  </div>
</template>

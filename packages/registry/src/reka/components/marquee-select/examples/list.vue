<script setup lang="ts">
import type { MarqueeSelectProps } from "@sulaf/registry/reka/components/marquee-select";

// The panel does not read Reka's props, so the demo lists the ones to change.
const props = withDefaults(
  defineProps<
    MarqueeSelectProps & {
      orientation?: "horizontal" | "vertical";
      selectionBehavior?: "toggle" | "replace";
      disabled?: boolean;
      loop?: boolean;
      highlightOnHover?: boolean;
      keepFocusOnValueChange?: boolean;
      max?: number;
    }
  >(),
  {
    orientation: "vertical",
    multiple: true,
    selectionBehavior: "replace",
    intersect: "touch",
    threshold: 4,
    max: 0,
    disabled: false,
    loop: false,
    highlightOnHover: false,
    keepFocusOnValueChange: true,
    disableAnimation: false,
  },
);

const rows = Array.from({ length: 24 }, (_, i) => ({
  name: `Invoice ${String(i + 1).padStart(3, "0")}.pdf`,
  size: `${(i % 7) * 32 + 48} KB`,
}));
</script>

<template>
  <MarqueeSelect v-bind="props" class="max-w-sm">
    <!-- The side padding is the empty space where a drag starts. -->
    <MarqueeSelectContent aria-label="Invoices" class="gap-1 px-8">
      <MarqueeSelectItem
        v-for="row in rows"
        :key="row.name"
        :value="row.name"
        class="flex items-center justify-between gap-4"
      >
        <span class="truncate" :title="row.name">{{ row.name }}</span>
        <span class="text-muted-foreground shrink-0 tabular-nums">{{ row.size }}</span>
      </MarqueeSelectItem>
    </MarqueeSelectContent>
  </MarqueeSelect>
</template>

<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  item: { new?: boolean; beta?: boolean; soon?: boolean };
  /** Show a small circle instead of the label. */
  dot?: boolean;
  class?: HTMLAttributes["class"];
}>();

// Only one badge shows. The first match wins.
const BADGES = [
  {
    key: "soon",
    label: "Soon",
    dot: "border border-muted-foreground bg-transparent",
    color: "text-muted-foreground",
  },
  {
    key: "beta",
    label: "Beta",
    dot: "border-0 bg-muted-foreground",
    color: "text-muted-foreground",
  },
  { key: "new", label: "New", dot: "border-0 bg-foreground", color: "text-foreground" },
] as const;

const badge = computed(() => BADGES.find(({ key }) => props.item[key]));
</script>

<template>
  <Tooltip v-if="badge && props.dot">
    <!-- Focusable, so that keyboard and touch users can open the tooltip too. -->
    <TooltipTrigger as-child>
      <Badge
        variant="outline"
        tabindex="0"
        :class="cn('size-2.5 shrink-0 rounded-full p-0', badge.dot, props.class)"
      >
        <span class="sr-only">{{ badge.label }}</span>
      </Badge>
    </TooltipTrigger>
    <TooltipContent side="right">{{ badge.label }}</TooltipContent>
  </Tooltip>
  <Badge
    v-else-if="badge"
    variant="outline"
    :class="
      cn(
        'h-5 rounded-[10px] border-transparent bg-muted px-2 text-xs leading-none',
        badge.color,
        props.class,
      )
    "
  >
    {{ badge.label }}
  </Badge>
</template>

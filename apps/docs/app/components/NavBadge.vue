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
    dot: "bg-sky-500",
    color: "border-sky-500/35 bg-sky-500/12 text-sky-900 dark:bg-sky-500/18 dark:text-sky-200",
  },
  {
    key: "beta",
    label: "Beta",
    dot: "bg-orange-500",
    color:
      "border-orange-500/35 bg-orange-500/12 text-orange-900 dark:bg-orange-500/18 dark:text-orange-200",
  },
  {
    key: "new",
    label: "New",
    dot: "bg-emerald-500",
    color:
      "border-emerald-500/35 bg-emerald-500/12 text-emerald-900 dark:bg-emerald-500/18 dark:text-emerald-200",
  },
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
        :class="cn('size-2.5 shrink-0 rounded-full border-none p-0', badge.dot, props.class)"
      >
        <span class="sr-only">{{ badge.label }}</span>
      </Badge>
    </TooltipTrigger>
    <TooltipContent side="right">{{ badge.label }}</TooltipContent>
  </Tooltip>
  <Badge
    v-else-if="badge"
    variant="outline"
    :class="cn('h-4 px-1.5 text-[0.65rem] leading-none', badge.color, props.class)"
  >
    {{ badge.label }}
  </Badge>
</template>

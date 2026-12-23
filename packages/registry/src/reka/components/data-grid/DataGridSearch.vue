<script setup lang="ts">
import { ChevronDown, ChevronUp, X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { Input } from "@sulaf/ui/components/ui/input";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";
import type { VNode } from "vue";

import { useDataGridContext } from "./context";
import type { DataGridSearchProps } from "./types";

const props = withDefaults(defineProps<DataGridSearchProps>(), { placeholder: "Find in grid…" });

const { grid } = useDataGridContext();
const { search } = grid;

const status = computed(() => {
  if (!search.query.trim()) return "";
  return search.matches.length ? `${search.index + 1} of ${search.matches.length}` : "No results";
});

function close() {
  search.open = false;
  grid.focus();
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") close();
  // On a button, Enter presses the button.
  else if (event.key !== "Enter" || !(event.target instanceof HTMLInputElement)) return;
  else if (event.shiftKey) search.previous();
  else search.next();
  event.preventDefault();
  event.stopPropagation();
}

const focusInput = ({ el }: VNode) => (el as HTMLElement).querySelector("input")?.focus();
</script>

<template>
  <!-- A key opens it, so it shows at once and does not animate. -->
  <div
    v-if="search.open"
    @vue:mounted="focusInput"
    role="search"
    data-slot="data-grid-search"
    :class="
      cn(
        'bg-popover text-popover-foreground absolute inset-e-3 top-11 z-40 flex max-w-[calc(100%-1.5rem)] items-center gap-1 rounded-xl p-1 shadow-lg ring-1 ring-foreground/10 forced-colors:outline-1 forced-colors:outline-solid',
        props.class,
      )
    "
    @keydown="onKeydown"
  >
    <Input
      v-model="search.query"
      type="search"
      :placeholder="placeholder"
      :aria-label="placeholder"
      class="h-8 w-44 border-0 shadow-none focus-visible:ring-0"
    />
    <span role="status" class="text-muted-foreground min-w-16 text-center text-xs tabular-nums">
      {{ status }}
    </span>
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Previous match"
      :disabled="!search.matches.length"
      @click="search.previous()"
    >
      <ChevronUp />
    </Button>
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Next match"
      :disabled="!search.matches.length"
      @click="search.next()"
    >
      <ChevronDown />
    </Button>
    <Button variant="ghost" size="icon-sm" aria-label="Close search" @click="close">
      <X />
    </Button>
  </div>
</template>

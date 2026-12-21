<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";

import type { KanbanBoardProps } from "./types";

const props = withDefaults(defineProps<KanbanBoardProps>(), { as: "div" });
const forwarded = reactiveOmit(props, "class");
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="kanban-board"
    :class="cn('flex items-start gap-4', props.class)"
  >
    <slot />
  </Primitive>
</template>

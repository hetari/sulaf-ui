<script setup lang="ts">
import { X } from "@lucide/vue";
import { ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarAlign, ActionBarProps, ActionBarSide } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const open = ref(false);
const side = ref<ActionBarSide>("top");
const align = ref<ActionBarAlign>("center");

const sides: ActionBarSide[] = ["top", "bottom"];
const aligns: ActionBarAlign[] = ["start", "center", "end"];
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div class="flex gap-2">
      <Button
        v-for="value in sides"
        :key="value"
        size="sm"
        :variant="side === value ? 'default' : 'outline'"
        @click="side = value"
      >
        {{ value }}
      </Button>
    </div>
    <div class="flex gap-2">
      <Button
        v-for="value in aligns"
        :key="value"
        size="sm"
        :variant="align === value ? 'default' : 'outline'"
        @click="align = value"
      >
        {{ value }}
      </Button>
    </div>
    <Button variant="secondary" @click="open = !open">{{ open ? "Hide" : "Show" }} bar</Button>
    <ActionBar v-bind="props" v-model:open="open" :side="side" :align="align">
      <ActionBarGroup>
        <ActionBarItem
          @select="
            $event.preventDefault();
            toast(`${side}, ${align}`);
          "
        >
          {{ side }}, {{ align }}</ActionBarItem
        >
      </ActionBarGroup>
      <ActionBarClose><X /></ActionBarClose>
    </ActionBar>
  </div>
</template>

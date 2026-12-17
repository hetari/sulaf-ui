<script setup lang="ts">
import { shallowRef } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), {
  open: undefined,
  loop: true,
  orientation: "horizontal",
  side: "top",
  align: "center",
  sideOffset: 16,
  alignOffset: 16,
});

const open = shallowRef(false);
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <Button variant="secondary" @click="open = !open">{{ open ? "Hide" : "Show" }} bar</Button>
    <ActionBar v-bind="props" v-model:open="open">
      <ActionBarGroup>
        <ActionBarItem
          @select="
            $event.preventDefault();
            toast(`${props.side}, ${props.align}`);
          "
        >
          {{ props.side }}, {{ props.align }}
        </ActionBarItem>
        <ActionBarItem
          @select="
            $event.preventDefault();
            toast('Reset');
          "
        >
          Reset
        </ActionBarItem>
      </ActionBarGroup>
      <ActionBarClose />
    </ActionBar>
  </div>
</template>

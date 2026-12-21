<script setup lang="ts">
import { Trash2Icon } from "@lucide/vue";
import type { ActionBarProps } from "@sulaf/registry/reka/components/action-bar";
import { ref } from "vue";

const props = withDefaults(defineProps<ActionBarProps>(), {
  open: undefined,
  loop: true,
  orientation: "horizontal",
  side: "bottom",
  align: "center",
  sideOffset: 16,
  alignOffset: 16,
  disableAnimation: true,
});

const selected = ref(false);
</script>

<template>
  <label
    class="flex cursor-pointer items-center gap-3 rounded-xl p-2 text-sm hover:bg-muted/60 has-data-[state=checked]:bg-muted"
  >
    <Checkbox v-model="selected" @keydown.enter="selected = !selected" />
    Select Report.pdf
  </label>
  <ActionBar v-bind="props" :open="selected" @update:open="selected = false">
    <ActionBarSelection>
      <span>1 selected</span>
      <ActionBarSeparator class="h-4" />
      <ActionBarClose />
    </ActionBarSelection>
    <ActionBarSeparator />
    <ActionBarGroup>
      <ActionBarItem variant="destructive"><Trash2Icon /> Delete</ActionBarItem>
    </ActionBarGroup>
  </ActionBar>
</template>

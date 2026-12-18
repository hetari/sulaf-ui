<script setup lang="ts">
import { ChevronsUpDown } from "@lucide/vue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@sulaf/ui/components/ui/select";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { popupMotion } from "../data-grid";
import type { DataGridRowHeight } from "../data-grid";
import type { DataGridRowHeightMenuProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DataGridRowHeightMenuProps>(), { align: "end" });

const names = computed(() => ({
  short: "Short",
  medium: "Medium",
  tall: "Tall",
  "extra-tall": "Extra tall",
  ...props.labels,
}));

const height = computed({
  get: () => props.grid.rowHeight,
  set: (value: DataGridRowHeight) => {
    const { grid } = props;
    grid.rowHeight = value;
  },
});
</script>

<template>
  <Select v-model="height" :disabled="disabled">
    <SelectTrigger
      size="sm"
      aria-label="Row height"
      data-slot="data-grid-row-height-menu"
      v-bind="$attrs"
      :class="cn('font-medium', props.class)"
    >
      <ChevronsUpDown />
      <SelectValue />
    </SelectTrigger>
    <SelectContent
      :align="align"
      :side="side"
      :side-offset="sideOffset"
      :class="popupMotion(disableAnimation)"
    >
      <SelectItem v-for="(name, value) in names" :key="value" :value="value">
        {{ name }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>

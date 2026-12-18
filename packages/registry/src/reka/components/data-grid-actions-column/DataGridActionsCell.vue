<script setup lang="ts">
import { MoreHorizontal } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@sulaf/ui/components/ui/dropdown-menu";

import { popupMotion, useDataGridContext } from "../data-grid";
import type { DataGridActionsCellProps } from "./types";

const props = defineProps<DataGridActionsCellProps>();

const { grid, disableAnimation } = useDataGridContext();

const getActions = () =>
  props.actions({ row: props.cell.row.original, rowId: props.cell.row.id, grid });
</script>

<template>
  <div class="flex w-full justify-center">
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button
          variant="ghost"
          size="icon-sm"
          tabindex="-1"
          :aria-label="`Actions for row ${cell.row.getDisplayIndex() + 1}`"
        >
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        :class="popupMotion(disableAnimation)"
        @close-auto-focus.prevent="grid.focus()"
      >
        <template v-for="action in getActions()" :key="action.label">
          <DropdownMenuSeparator v-if="action.separator" />
          <DropdownMenuItem
            :variant="action.variant"
            :disabled="action.disabled"
            @select="action.onSelect()"
          >
            {{ action.label }}
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>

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
import { cn } from "@sulaf/ui/lib/utils";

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
          :aria-label="`Actions for ${rowLabel?.(cell.row.original) ?? `row ${cell.row.getDisplayIndex() + 1}`}`"
          :class="
            cn(
              // Only a mouse waits for hover. Touch always shows the button.
              '[@media(hover:hover)_and_(pointer:fine)]:opacity-0',
              'group-hover/row:opacity-100 group-focus-within/row:opacity-100 group-data-[state=selected]/row:opacity-100',
              // The grid keeps DOM focus, so the active cell stands in for focus within the row.
              'group-focus/grid:group-has-data-focused/row:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100',
              'transition-[opacity,color,background-color,box-shadow] duration-[120ms] motion-reduce:transition-none',
              disableAnimation && 'transition-none',
            )
          "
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

<script setup lang="ts">
import { ArrowUpIcon, ChevronDown } from "@lucide/vue";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@sulaf/ui/components/ui/dropdown-menu";
import { cn } from "@sulaf/ui/lib/utils";
import { FlexRender } from "@tanstack/vue-table";
import { RovingFocusItem } from "reka-ui";
import { computed } from "vue";

import { useDataGridContext } from "./context";
import DataGridVariantIcon from "./DataGridVariantIcon.vue";
import { popupMotion } from "./motion";
import type { DataGridColumnHeaderProps } from "./types";
import { getLabel, getMeta, getVariant, hasData } from "./values";

const props = defineProps<DataGridColumnHeaderProps>();

const { grid, disableAnimation, fitColumn } = useDataGridContext();

const column = computed(() => props.header.column);
const label = computed(() => getLabel(column.value));
const sorted = computed(() => column.value.getIsSorted());
const pinned = computed(() => column.value.getIsPinned());
// Numbers end-align, so their header does too.
const numeric = computed(() => getVariant(column.value) === "number");

const SORTS = { asc: "Sort ascending", desc: "Sort descending" } as const;
const SIDES = { start: "Pin to start", end: "Pin to end" } as const;

function sort(direction: keyof typeof SORTS) {
  if (sorted.value === direction) column.value.clearSorting();
  else column.value.toggleSorting(direction === "desc", false);
}

/** `Shift` and an arrow key on the header resize the column, for people with no pointer. */
function onKeydown(event: KeyboardEvent) {
  if (!event.shiftKey || !column.value.getCanResize()) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const grows = event.key === (grid.dir === "rtl" ? "ArrowLeft" : "ArrowRight");
  const { minSize = 0, maxSize = Infinity } = column.value.columnDef;
  const size = column.value.getSize() + (grows ? 8 : -8);
  grid.table.setColumnSizing((sizing) => ({
    ...sizing,
    [column.value.id]: Math.min(maxSize, Math.max(minSize, size)),
  }));
}

const pin = (side: keyof typeof SIDES) => column.value.pin(pinned.value === side ? false : side);

// The menu can take this header away, and then nothing has focus.
function onCloseAutoFocus(event: Event) {
  if (column.value.getIsVisible() && column.value.getIsPinned() === pinned.value) return;
  event.preventDefault();
  grid.focus();
}
</script>

<template>
  <div
    role="columnheader"
    data-slot="data-grid-column-header"
    :data-pinned="pinned || undefined"
    :aria-sort="sorted ? (sorted === 'asc' ? 'ascending' : 'descending') : undefined"
    :class="
      cn(
        'bg-background relative flex shrink-0 items-center border-e',
        pinned && 'sticky z-20',
        props.class,
      )
    "
  >
    <slot>
      <div v-if="!hasData(column)" class="flex w-full items-center px-2">
        <FlexRender :header="header" />
      </div>

      <DropdownMenu v-else>
        <RovingFocusItem as-child :tab-stop-id="column.id">
          <DropdownMenuTrigger
            :aria-keyshortcuts="
              column.getCanResize() ? 'Shift+ArrowLeft Shift+ArrowRight' : undefined
            "
            @keydown="onKeydown"
            class="hover:bg-accent/50 data-[state=open]:bg-accent focus-visible:ring-ring flex size-full min-w-0 items-center gap-2 px-2 font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset [&_svg]:size-3.5 [&_svg]:shrink-0"
          >
            <span class="text-muted-foreground flex">
              <component
                :is="getMeta(column).icon"
                v-if="getMeta(column).icon"
                aria-hidden="true"
              />
              <DataGridVariantIcon v-else :variant="getVariant(column)" />
            </span>
            <span data-fit :class="cn('truncate', numeric && 'order-last ms-auto')"
              ><FlexRender :header="header"
            /></span>
            <!-- It fades in and out, and turns for the other direction. -->
            <Transition
              :css="!disableAnimation"
              enter-active-class="motion-safe:transition-[opacity,rotate] motion-safe:duration-160"
              enter-from-class="opacity-0"
              leave-active-class="motion-safe:transition-opacity motion-safe:duration-160"
              leave-to-class="opacity-0"
            >
              <ArrowUpIcon
                v-if="sorted"
                aria-hidden="true"
                :class="
                  cn(
                    sorted === 'desc' && 'rotate-180',
                    !disableAnimation &&
                      'motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.77,0,0.175,1)]',
                  )
                "
              />
            </Transition>
            <ChevronDown
              aria-hidden="true"
              :class="cn('text-muted-foreground', !numeric && 'ms-auto')"
            />
          </DropdownMenuTrigger>
        </RovingFocusItem>
        <DropdownMenuContent
          align="start"
          :class="cn('min-w-44', popupMotion(disableAnimation))"
          @close-auto-focus="onCloseAutoFocus"
        >
          <template v-if="column.getCanSort()">
            <DropdownMenuCheckboxItem
              v-for="(text, direction) in SORTS"
              :key="direction"
              :model-value="sorted === direction"
              @update:model-value="sort(direction)"
            >
              {{ text }}
            </DropdownMenuCheckboxItem>
          </template>
          <template v-if="column.getCanPin()">
            <DropdownMenuSeparator v-if="column.getCanSort()" />
            <DropdownMenuCheckboxItem
              v-for="(text, side) in SIDES"
              :key="side"
              :model-value="pinned === side"
              @update:model-value="pin(side)"
            >
              {{ text }}
            </DropdownMenuCheckboxItem>
          </template>
          <DropdownMenuSeparator />
          <DropdownMenuItem v-if="column.getCanResize()" inset @select="fitColumn(column.id)">
            Fit to content
          </DropdownMenuItem>
          <DropdownMenuItem
            v-if="column.getCanHide()"
            inset
            @select="column.toggleVisibility(false)"
          >
            Hide column
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </slot>

    <!-- For the pointer only. The keyboard has Shift + arrow keys and "Fit to content". While you
    drag, its line runs down the whole grid. -->
    <div
      v-if="column.getCanResize()"
      aria-hidden="true"
      :data-resizing="column.getIsResizing() ? '' : undefined"
      :title="`Resize ${label}`"
      class="hover:after:bg-ring data-resizing:after:bg-primary absolute data-resizing:after:bottom-auto data-resizing:after:h-(--grid-height,100%) inset-y-0 -inset-e-1.5 z-10 w-3 cursor-col-resize touch-none after:absolute after:inset-y-0 after:inset-s-1 after:w-0.5"
      @mousedown="header.getResizeHandler()($event)"
      @touchstart.passive="header.getResizeHandler()($event)"
      @dblclick="fitColumn(column.id)"
    />
  </div>
</template>

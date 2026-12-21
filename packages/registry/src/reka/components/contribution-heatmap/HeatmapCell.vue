<script setup lang="ts">
import { Tooltip, TooltipContent, TooltipTrigger } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import { type HTMLAttributes, computed, useTemplateRef } from "vue";

import { injectHeatmapContext } from "./context";
import type { HeatmapCellEmits, HeatmapCellProp, HeatmapCellProps } from "./types";
import { formatContributions, getPaletteColor, getTooltipMotion } from "./utils";

defineOptions({ inheritAttrs: false });

const props = defineProps<HeatmapCellProps & { class?: HTMLAttributes["class"] }>();
const emits = defineEmits<HeatmapCellEmits>();
defineSlots<{
  /** Content of the cell. */
  default?: (props: { cell: HeatmapCellProp }) => unknown;
  /** Content of the tooltip. */
  tooltip?: (props: { cell: HeatmapCellProp }) => unknown;
}>();

const { id, onCellClick, palette, disableAnimation, tabStop, setTabStop, tooltip } =
  injectHeatmapContext();
const tooltipId = `${id}-tooltip`;
const button = useTemplateRef<HTMLButtonElement>("button");

// Compared here, so that a change renders two cells and not all of them.
const isTabStop = computed(() => tabStop.value === props.cell.key);
const isActive = computed(() => tooltip.activeKey.value === props.cell.key);

// A click focuses the button too, and must not open the tooltip that it just closed.
let isPointerDown = false;

function onPointerenter(event: PointerEvent) {
  if (event.pointerType !== "touch") tooltip.enter(props.cell.key);
}

function onPointerleave() {
  isPointerDown = false;
  tooltip.leave();
}

function onPointerdown() {
  isPointerDown = true;
  tooltip.hide();
}

function onFocus() {
  setTabStop(props.cell.key);
  if (!isPointerDown) tooltip.show(props.cell.key);
}

function activate() {
  onCellClick(props.cell);
  emits("click", props.cell);
}
</script>

<template>
  <button
    v-bind="$attrs"
    ref="button"
    type="button"
    data-slot="contribution-heatmap-cell"
    role="gridcell"
    :tabindex="isTabStop ? 0 : -1"
    :data-level="props.cell.level"
    :data-state="isActive ? 'open' : 'closed'"
    :data-date="props.cell.key"
    :data-row="props.cell.row"
    :data-col="props.cell.col"
    :aria-label="`${formatContributions(props.cell.contributions)} on ${props.cell.dateLabel}`"
    :aria-describedby="isActive ? tooltipId : undefined"
    :class="
      cn(
        'size-3.5 cursor-pointer rounded-[3px] border border-border/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-none sm:size-4',
        !disableAnimation && 'motion-safe:transition-[background-color] motion-safe:duration-200',
        getPaletteColor(palette, props.cell.level),
        props.class,
      )
    "
    @pointerenter="onPointerenter"
    @pointerleave="onPointerleave"
    @pointerdown="onPointerdown"
    @pointerup="isPointerDown = false"
    @focus="onFocus"
    @blur="tooltip.hide"
    @click="activate"
  >
    <slot :cell="props.cell" />
  </button>

  <!-- Only the active cell has a tooltip. Reka UI closes it on Escape and on scroll. -->
  <Tooltip
    v-if="isActive"
    :open="true"
    disable-hoverable-content
    @update:open="(open) => open || tooltip.hide()"
  >
    <!-- Gives the position of the button to the tooltip, and is not shown. -->
    <TooltipTrigger as="span" class="hidden" :reference="button ?? undefined" />
    <TooltipContent
      :class="getTooltipMotion(!disableAnimation && !tooltip.isInstant.value)"
      @pointerenter="tooltip.keep"
      @pointerleave="tooltip.leave"
    >
      <div :id="tooltipId">
        <slot name="tooltip" :cell="props.cell">
          <div class="flex flex-col gap-1">
            <span class="font-medium">{{ formatContributions(props.cell.contributions) }}</span>
            <span class="text-[10px] opacity-80">{{ props.cell.dateLabel }}</span>
          </div>
        </slot>
      </div>
    </TooltipContent>
  </Tooltip>
</template>

<script setup lang="ts">
import { useFloatingPanel } from "./context";
import type { FloatingPanelEdge } from "./types";

const { startDrag, moveDrag, endDrag, onArrowKey } = useFloatingPanel();

// The sides are physical, not logical: the panel is placed in viewport pixels.
const edges: { edge: FloatingPanelEdge; class: string; style: Record<string, string> }[] = [
  { edge: "n", class: "h-1.5 cursor-ns-resize", style: { top: "0", left: "0", right: "0" } },
  { edge: "s", class: "h-1.5 cursor-ns-resize", style: { bottom: "0", left: "0", right: "0" } },
  { edge: "w", class: "w-1.5 cursor-ew-resize", style: { left: "0", top: "0", bottom: "0" } },
  { edge: "e", class: "w-1.5 cursor-ew-resize", style: { right: "0", top: "0", bottom: "0" } },
  { edge: "nw", class: "size-3 cursor-nwse-resize", style: { top: "0", left: "0" } },
  { edge: "ne", class: "size-3 cursor-nesw-resize", style: { top: "0", right: "0" } },
  { edge: "sw", class: "size-3 cursor-nesw-resize", style: { bottom: "0", left: "0" } },
];
</script>

<template>
  <div
    v-for="handle in edges"
    :key="handle.edge"
    aria-hidden="true"
    data-slot="floating-panel-resize-handle"
    :data-edge="handle.edge"
    class="absolute touch-none"
    :class="handle.class"
    :style="handle.style"
    @pointerdown.prevent="startDrag($event, handle.edge)"
    @pointermove="moveDrag"
    @pointerup="endDrag"
    @pointercancel="endDrag"
    @lostpointercapture="endDrag"
  />
  <!-- One corner takes focus, so the keyboard can resize too. -->
  <button
    type="button"
    aria-label="Resize panel. Use the arrow keys."
    data-slot="floating-panel-resize-handle"
    data-edge="se"
    class="absolute size-4 cursor-nwse-resize touch-none rounded-tl-lg rounded-br-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset pointer-coarse:size-8"
    :style="{ bottom: '0', right: '0' }"
    @pointerdown.prevent="startDrag($event, 'se')"
    @pointermove="moveDrag"
    @pointerup="endDrag"
    @pointercancel="endDrag"
    @lostpointercapture="endDrag"
    @keydown="onArrowKey($event, 'se')"
  >
    <span
      aria-hidden="true"
      class="absolute size-2 rounded-br-md border-muted-foreground/60"
      style="right: 5px; bottom: 5px; border-right-width: 2px; border-bottom-width: 2px"
    />
  </button>
</template>

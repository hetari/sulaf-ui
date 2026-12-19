<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { getStroke } from "perfect-freehand";
import { computed, shallowRef, useTemplateRef, watch } from "vue";

import { useSignaturePadContext } from "./context";
import { toPath } from "./image";
import type { SignaturePadCanvasProps } from "./types";

const props = withDefaults(defineProps<SignaturePadCanvasProps>(), {
  label: (empty: boolean) => (empty ? "Signature, empty" : "Signature, signed"),
});

defineSlots<{
  /** Replaces the line and the "Sign here" hint. */
  default?: (props: {
    /** True when nothing is drawn and no stroke is in progress. */
    empty: boolean;
  }) => unknown;
}>();

const { paths, editable, disabled, penColor, stroke, setCanvas, start, add } =
  useSignaturePadContext();

const svg = useTemplateRef<SVGSVGElement>("svg");
watch(svg, (element) => setCanvas(element ?? undefined), { flush: "post" });

// The pointer that draws now. A second finger or a resting palm is ignored.
let pointer: number | undefined;
let fromPen = false;
const points = shallowRef<number[][]>([]);

// `last` runs the line to the point where the pointer lifted.
const outline = (last: boolean) =>
  toPath(getStroke(points.value, { ...stroke.value, simulatePressure: !fromPen, last }));
const current = computed(() => (points.value.length ? outline(false) : ""));
const empty = computed(() => !paths.value.length && !points.value.length);

function pointAt(event: PointerEvent) {
  const box = svg.value!.getBoundingClientRect();
  return [event.clientX - box.left, event.clientY - box.top, event.pressure];
}

function onDown(event: PointerEvent) {
  if (!editable.value || event.button !== 0 || pointer !== undefined) return;
  event.preventDefault();
  pointer = event.pointerId;
  fromPen = event.pointerType === "pen";
  svg.value!.setPointerCapture?.(event.pointerId);
  points.value = [pointAt(event)];
  start();
}

function onMove(event: PointerEvent) {
  if (event.pointerId !== pointer) return;
  // Fast strokes send several positions for each frame.
  const events = event.getCoalescedEvents?.() ?? [];
  points.value = [...points.value, ...(events.length ? events : [event]).map(pointAt)];
}

function onEnd(event: PointerEvent) {
  if (event.pointerId !== pointer) return;
  pointer = undefined;
  const path = outline(true);
  points.value = [];
  if (path && editable.value) add(path);
}
</script>

<template>
  <div
    data-slot="signature-pad-canvas"
    :data-empty="empty ? '' : undefined"
    :data-drawing="points.length ? '' : undefined"
    :class="
      cn(
        'relative h-48 w-full rounded-xl bg-muted/60 text-foreground',
        disabled && 'opacity-50',
        props.class,
      )
    "
  >
    <slot :empty="empty">
      <div aria-hidden="true" class="pointer-events-none absolute inset-x-6 bottom-9 border-b">
        <span v-if="empty" class="absolute inset-s-0 bottom-2 text-sm text-muted-foreground">
          Sign here
        </span>
      </div>
    </slot>
    <svg
      ref="svg"
      role="img"
      :aria-label="label(!paths.length)"
      :fill="penColor ?? 'currentColor'"
      :class="
        cn(
          'absolute inset-0 size-full rounded-[inherit] select-none',
          editable && 'cursor-crosshair touch-none',
        )
      "
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onEnd"
      @pointercancel="onEnd"
      @lostpointercapture="onEnd"
    >
      <path v-for="(path, index) in paths" :key="index" :d="path" />
      <path v-if="current" :d="current" />
    </svg>
  </div>
</template>

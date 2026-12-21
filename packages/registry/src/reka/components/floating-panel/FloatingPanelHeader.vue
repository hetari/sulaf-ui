<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, unrefElement } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed, useTemplateRef, watchEffect } from "vue";

import { useFloatingPanel } from "./context";
import type { FloatingPanelHeaderProps } from "./types";

const props = defineProps<FloatingPanelHeaderProps>();
const forwarded = reactiveOmit(props, "class");

const { header, stage, setStage, draggable, resizable, startDrag, moveDrag, endDrag, onArrowKey } =
  useFloatingPanel();

// The minimized panel is as tall as this element.
const element = useTemplateRef("element");
watchEffect(() => (header.value = unrefElement(element) as HTMLElement | undefined));

const movable = computed(() => draggable.value && stage.value !== "maximized");

// Buttons and fields in the header keep their own clicks.
const onControl = (event: Event) =>
  Boolean((event.target as Element).closest("button, a, input, select, textarea, label"));

function onPointerdown(event: PointerEvent) {
  if (!onControl(event)) startDrag(event, "move");
}

function onDblclick(event: MouseEvent) {
  if (onControl(event) || !resizable.value) return;
  setStage(stage.value === "maximized" ? "default" : "maximized");
}
</script>

<template>
  <Primitive
    ref="element"
    v-bind="forwarded"
    role="group"
    aria-label="Panel header. Use the arrow keys to move the panel."
    :tabindex="movable ? 0 : undefined"
    data-slot="floating-panel-header"
    :class="
      cn(
        'flex shrink-0 items-center gap-1 rounded-t-[inherit] py-2 ps-4 pe-2 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
        movable && 'cursor-grab touch-none select-none active:cursor-grabbing',
        props.class,
      )
    "
    @pointerdown="onPointerdown"
    @pointermove="moveDrag"
    @pointerup="endDrag"
    @pointercancel="endDrag"
    @lostpointercapture="endDrag"
    @dblclick="onDblclick"
    @keydown="onArrowKey($event, 'move')"
  >
    <slot />
  </Primitive>
</template>

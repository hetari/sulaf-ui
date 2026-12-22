<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import {
  tryOnMounted,
  useElementVisibility,
  useEventListener,
  useMediaQuery,
  useMouseInElement,
  useMutationObserver,
  usePreferredReducedMotion,
  useRafFn,
  useResizeObserver,
  watchImmediate,
} from "@vueuse/core";
import { computed, useTemplateRef, watch } from "vue";

import { asciiLevel } from "./ascii";
import { useAnnouncementContext } from "./context";
import type { AnnouncementAsciiProps } from "./types";

const props = withDefaults(defineProps<AnnouncementAsciiProps>(), {
  cellSize: 10,
  glyphs: " .:-=+*#%@",
  interactive: true,
});

const { disableAnimation } = useAnnouncementContext();
const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !disableAnimation.value && reducedMotion.value !== "reduce");

const canvas = useTemplateRef<HTMLCanvasElement>("canvas");
const onScreen = useElementVisibility(canvas, { initialValue: true });
const mouse = useMouseInElement(canvas, { type: "client" });
// A tap would leave the light where it was, so only a mouse or a pen that can hover gets it.
const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");

// Not zero, so a still frame already shows the pattern.
let time = 7;

function draw() {
  const element = canvas.value;
  const context = element?.getContext("2d");
  if (!element || !context) return;

  const { clientWidth: width, clientHeight: height } = element;
  const ratio = window.devicePixelRatio || 1;
  if (element.width !== Math.round(width * ratio)) element.width = Math.round(width * ratio);
  if (element.height !== Math.round(height * ratio)) element.height = Math.round(height * ratio);

  // Read on each draw, to follow the text color and direction.
  const style = getComputedStyle(element);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.fillStyle = style.color;
  context.font = `500 ${props.cellSize * 0.9}px ui-monospace, monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";

  const hovered = props.interactive && animated.value && canHover.value && !mouse.isOutside.value;
  const frame = {
    width,
    height,
    time,
    mirrored: style.direction === "rtl",
    pointer: hovered ? { x: mouse.elementX.value, y: mouse.elementY.value } : null,
  };
  const cellWidth = props.cellSize * 0.6;

  for (let y = props.cellSize / 2; y < height; y += props.cellSize) {
    for (let x = cellWidth / 2; x < width; x += cellWidth) {
      const level = asciiLevel(x, y, frame);
      const glyph = props.glyphs[Math.floor(level * (props.glyphs.length - 1))];
      if (!glyph || glyph === " ") continue;
      context.globalAlpha = 0.4 + level * 0.6;
      context.fillText(glyph, x, y);
    }
  }
}

// Characters change in steps, so 30 frames a second is enough.
const loop = useRafFn(
  ({ delta }) => {
    time += Math.min(delta, 100) / 1000;
    draw();
  },
  { immediate: false, fpsLimit: 30 },
);

tryOnMounted(() => {
  watchImmediate(
    () => animated.value && onScreen.value,
    (run) => {
      if (run) loop.resume();
      else loop.pause();
      draw();
    },
  );
  watch(() => [props.cellSize, props.glyphs], draw);
});
useResizeObserver(canvas, draw);

// A still frame must also follow a new theme or look. The color can fade, so draw at its end too.
useMutationObserver(() => canvas.value?.ownerDocument.documentElement, draw, {
  attributeFilter: ["class", "style", "data-theme", "dir"],
});
useEventListener(() => canvas.value?.parentElement, "transitionend", draw);
</script>

<template>
  <canvas
    ref="canvas"
    aria-hidden="true"
    data-slot="announcement-ascii"
    :class="
      cn(
        'pointer-events-none absolute inset-0 -z-10 size-full rounded-[inherit] opacity-25',
        props.class,
      )
    "
  />
</template>

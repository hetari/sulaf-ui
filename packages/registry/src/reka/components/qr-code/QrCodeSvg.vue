<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { type Color, colorToString } from "reka-ui";
import { type ComponentPublicInstance, computed } from "vue";

import { injectQrCodeContext } from "./context";
import type { QrCodeSvgProps } from "./types";

const props = defineProps<QrCodeSvgProps>();

const { root, count, rings, eyes, svg } = injectQrCodeContext();

const viewBox = computed(() => {
  const width = count.value + root.margin * 2;
  return `${-root.margin} ${-root.margin} ${width} ${width}`;
});

const toCss = (color?: string | Color) =>
  typeof color === "object" ? colorToString(color) : color;

const setSvg = (element: Element | ComponentPublicInstance | null) => {
  svg.value = element as SVGSVGElement | null;
};
</script>

<template>
  <div
    data-slot="qr-code-frame"
    :class="cn('relative shrink-0 overflow-hidden rounded-lg bg-background', props.class)"
    :style="{
      width: `${root.size}px`,
      height: `${root.size}px`,
      backgroundColor: toCss(root.backgroundColor),
      color: toCss(root.color),
    }"
  >
    <!-- A QR code never mirrors, so it stays left to right. -->
    <svg
      v-if="count"
      :ref="setSvg"
      data-slot="qr-code-svg"
      :data-animate="root.disableAnimation ? undefined : ''"
      :style="{ '--qr-code-center': `${count / 2}px` }"
      :viewBox="viewBox"
      fill="currentColor"
      role="img"
      :aria-label="`QR code: ${root.value}`"
      dir="ltr"
      class="size-full"
    >
      <!-- Keyed by shape, so a new shape plays the entrance again and typing does not. -->
      <g :key="root.shape">
        <path
          v-for="(path, ring) in rings"
          :key="ring"
          data-qr-part="ring"
          :style="{ '--qr-code-ring': ring }"
          :d="path"
        />
        <g
          v-for="(eye, index) in eyes"
          :key="`eye-${index}`"
          data-qr-part="eye"
          :style="{ color: toCss(root.eyeColor) }"
        >
          <path :d="eye.frame" fill-rule="evenodd" />
          <path :d="eye.center" />
        </g>
      </g>
    </svg>
    <slot />
  </div>
</template>

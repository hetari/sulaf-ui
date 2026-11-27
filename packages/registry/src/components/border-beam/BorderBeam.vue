<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed, getCurrentInstance } from "vue";

import type { BorderBeamProps } from "./types";
import {
  buildBorderBeamGradient,
  isBorderBeamThemeColors,
  resolveBorderBeamStopsForScheme,
  useBorderBeamRing,
} from "./useBorderBeam";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  length: 10,
  thickness: 1,
  speed: 5,
  delay: 0,
  showOnTouch: false,
  pressScale: false,
  asChild: false,
  colorMode: undefined,
});

const defaultStops = "var(--primary, #60a5fa)";

const gradientProps = computed(() => ({
  length: props.length,
  mode: props.colorMode,
  lengthEnd: props.lengthEnd,
}));

function gradientForStops(stops: string | string[]) {
  return buildBorderBeamGradient(
    stops,
    gradientProps.value.length,
    gradientProps.value.mode,
    gradientProps.value.lengthEnd,
  );
}

const ringStyle = computed(() => {
  const mask = {
    padding: `${props.thickness}px`,
    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor",
    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    maskComposite: "exclude",
  } as const;

  const color = props.color;
  if (isBorderBeamThemeColors(color)) {
    const lightStops = resolveBorderBeamStopsForScheme(color, "light", defaultStops);
    const darkStops = resolveBorderBeamStopsForScheme(color, "dark", defaultStops);
    return {
      ...mask,
      "--border-beam-ring-bg": gradientForStops(lightStops),
      "--border-beam-ring-bg-dark": gradientForStops(darkStops),
    };
  }

  const stops = color ?? defaultStops;
  return {
    ...mask,
    background: gradientForStops(stops),
  };
});

const themeColorRing = computed(() => isBorderBeamThemeColors(props.color));

const rootStyle = computed(() => ({
  "--border-beam-duration": `${props.speed}s`,
  "--border-beam-delay": `${props.delay}s`,
}));

/** Vue coerces an omitted optional `reveal` boolean to `false` — only treat as controlled when passed. */
const revealPropPassed = computed(() => {
  const vnodeProps = getCurrentInstance()?.vnode?.props;
  if (!vnodeProps || typeof vnodeProps !== "object") return false;
  return Object.prototype.hasOwnProperty.call(vnodeProps, "reveal");
});

const effectiveReveal = computed(() => (revealPropPassed.value ? props.reveal : undefined));

const { ringRevealClasses } = useBorderBeamRing(() => ({
  revealOn: props.revealOn,
  reveal: effectiveReveal.value,
  showOnTouch: props.showOnTouch,
  pressScale: props.pressScale,
}));

const showOnTouchAttr = computed(() =>
  props.showOnTouch && props.revealOn === "hover" ? true : undefined,
);
</script>

<template>
  <Primitive
    :as-child="asChild"
    as="div"
    data-slot="border-beam"
    :class="cn('relative group/beam', props.class)"
    :style="rootStyle"
  >
    <slot />

    <span
      aria-hidden="true"
      data-slot="border-beam-ring"
      :data-show-on-touch="showOnTouchAttr"
      :class="
        cn(
          'pointer-events-none absolute inset-0 z-1 rounded-[inherit]',
          themeColorRing && 'border-beam-ring--theme',
          ringRevealClasses,
        )
      "
      :style="ringStyle"
    />
  </Primitive>
</template>

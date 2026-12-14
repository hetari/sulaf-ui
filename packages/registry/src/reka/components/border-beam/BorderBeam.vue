<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import type { BorderBeamColorStops, BorderBeamProps } from "./types";
import {
  DEFAULT_BEAM_COLOR,
  buildBorderBeamGradient,
  isBorderBeamThemeColors,
} from "./useBorderBeam";

const props = withDefaults(defineProps<BorderBeamProps>(), {
  as: "div",
  length: 10,
  thickness: 1,
  duration: 5,
  delay: 0,
  revealOn: "always",
  showOnTouch: false,
});

const ringStyle = computed(() => {
  const color = props.color ?? DEFAULT_BEAM_COLOR;
  const gradient = (stops: BorderBeamColorStops) =>
    buildBorderBeamGradient(stops, props.length, props.colorMode, props.lengthEnd);

  if (!isBorderBeamThemeColors(color)) {
    return { "--border-beam-ring-bg": gradient(color) };
  }

  return {
    "--border-beam-ring-bg": gradient(color.light ?? color.dark ?? DEFAULT_BEAM_COLOR),
    "--border-beam-ring-bg-dark": gradient(color.dark ?? color.light ?? DEFAULT_BEAM_COLOR),
  };
});

const rootStyle = computed(() => ({
  "--border-beam-delay": `${props.delay}s`,
  // Left unset when stopped, so the CSS fallback keeps the paused animation valid.
  "--border-beam-duration": props.duration > 0 ? `${props.duration}s` : undefined,
  "--border-beam-thickness": `${props.thickness}px`,
}));
</script>

<template>
  <Primitive
    :as="props.as"
    data-slot="border-beam"
    :data-paused="props.duration > 0 ? undefined : true"
    :class="cn('relative group/beam', props.class)"
    :style="rootStyle"
  >
    <slot />

    <span
      aria-hidden="true"
      data-slot="border-beam-ring"
      :data-reveal-on="props.revealOn === 'always' ? undefined : props.revealOn"
      :data-show-on-touch="props.showOnTouch && props.revealOn === 'hover' ? true : undefined"
      :data-theme-colors="isBorderBeamThemeColors(props.color) || undefined"
      class="pointer-events-none absolute inset-0 z-1"
      :style="ringStyle"
    />
  </Primitive>
</template>

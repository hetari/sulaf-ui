<script setup lang="ts">
import { GlobeIcon, ServerIcon } from "@lucide/vue";
import type { AnimatedBeamProps } from "@sulaf/registry/reka/components/animated-beam";
import { AnimatedBeam } from "@sulaf/registry/reka/components/animated-beam";
import { type Color, colorToString } from "reka-ui";
import { computed, useTemplateRef } from "vue";

type DemoProps = Omit<
  AnimatedBeamProps,
  "pathColor" | "gradientStartColor" | "gradientStopColor"
> & {
  /** Color of the line under the light. */
  pathColor?: string | Color;
  /** First color of the light. */
  gradientStartColor?: string | Color;
  /** Last color of the light. */
  gradientStopColor?: string | Color;
};

const props = withDefaults(defineProps<DemoProps>(), {
  curvature: 40,
  duration: 5,
  delay: 0,
  repeatDelay: 0,
  pathWidth: 2,
  pathOpacity: 0.2,
  disableAnimation: true,
  gradientStartColor: "#ffaa40",
  gradientStopColor: "#9c40ff",
});

const toHex = (value?: string | Color) =>
  typeof value === "object" ? colorToString(value) : value;
const beam = computed(() => ({
  ...props,
  pathColor: toHex(props.pathColor),
  gradientStartColor: toHex(props.gradientStartColor),
  gradientStopColor: toHex(props.gradientStopColor),
}));

const web = useTemplateRef("web");
const server = useTemplateRef("server");
</script>

<template>
  <div class="relative flex w-full max-w-sm items-center justify-between py-6" dir="ltr">
    <p class="sr-only">The web app connects to the server.</p>
    <AnimatedBeam v-bind="beam" :from="web" :to="server" />

    <div ref="web" class="relative flex size-12 items-center justify-center rounded-xl bg-muted">
      <GlobeIcon class="size-5" aria-hidden="true" />
      <span class="sr-only">Web app</span>
    </div>
    <div ref="server" class="relative flex size-14 items-center justify-center rounded-xl bg-muted">
      <ServerIcon class="size-5" aria-hidden="true" />
      <span class="sr-only">Server</span>
    </div>
  </div>
</template>

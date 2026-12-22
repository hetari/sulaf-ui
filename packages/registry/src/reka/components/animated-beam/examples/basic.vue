<script setup lang="ts">
import { CloudIcon, GlobeIcon, MonitorIcon, ServerIcon } from "@lucide/vue";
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
const phone = useTemplateRef("phone");
const server = useTemplateRef("server");
const database = useTemplateRef("database");
</script>

<template>
  <div class="relative flex w-full max-w-sm items-center justify-between py-6" dir="ltr">
    <p class="sr-only">
      The web app and the desktop app connect to the server, which connects to cloud storage.
    </p>
    <AnimatedBeam v-bind="beam" :from="web" :to="server" />
    <AnimatedBeam v-bind="beam" :from="phone" :to="server" :curvature="-props.curvature" />
    <AnimatedBeam v-bind="beam" :from="server" :to="database" :curvature="0" />

    <div class="flex flex-col gap-10">
      <div ref="web" class="relative flex size-12 items-center justify-center rounded-xl bg-muted">
        <GlobeIcon class="size-5" aria-hidden="true" />
        <span class="sr-only">Web app</span>
      </div>
      <div
        ref="phone"
        class="relative flex size-12 items-center justify-center rounded-xl bg-muted"
      >
        <MonitorIcon class="size-5" aria-hidden="true" />
        <span class="sr-only">Desktop app</span>
      </div>
    </div>
    <div ref="server" class="relative flex size-14 items-center justify-center rounded-xl bg-muted">
      <ServerIcon class="size-5" aria-hidden="true" />
      <span class="sr-only">Server</span>
    </div>
    <div
      ref="database"
      class="relative flex size-12 items-center justify-center rounded-xl bg-muted"
    >
      <CloudIcon class="size-5" aria-hidden="true" />
      <span class="sr-only">Cloud storage</span>
    </div>
  </div>
</template>

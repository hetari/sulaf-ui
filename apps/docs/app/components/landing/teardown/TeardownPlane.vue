<script setup lang="ts">
import TeardownDial from "./TeardownDial.vue";

/** One layer of the dial, 264px square: what you see, how it moves or what colors it. */
const props = defineProps<{
  layer: "surface" | "behavior" | "tokens";
}>();

const model = defineModel<number[]>({ required: true });

const value = computed(() => model.value[0] ?? 0);
/** The same math as `geometry.ts`: 0 is at the top and angles grow clockwise. */
const angle = computed(() => value.value - 90);
const point = computed(() => {
  const radians = (angle.value * Math.PI) / 180;
  return { x: 132 + 112 * Math.cos(radians), y: 132 + 112 * Math.sin(radians) };
});

const SWATCHES = [
  { token: "primary", class: "bg-primary" },
  { token: "muted", class: "bg-muted" },
  { token: "background", class: "border bg-background" },
  { token: "ring", class: "bg-ring" },
];
</script>

<template>
  <div dir="ltr" class="relative size-66 shrink-0 rounded-[28px] border bg-popover shadow-lg">
    <!-- A copy to look at. The dial to turn is at the end of the section. -->
    <div v-if="props.layer === 'surface'" inert class="absolute -inset-px">
      <TeardownDial v-model="model" mirror />
    </div>

    <template v-else-if="props.layer === 'behavior'">
      <svg viewBox="0 0 264 264" fill="none" aria-hidden="true" class="absolute -inset-px size-66">
        <circle cx="132" cy="132" r="112" stroke-dasharray="2 6" class="stroke-muted-foreground" />
        <path d="M132 132V20" stroke-dasharray="2 6" class="stroke-muted-foreground" />
        <line x1="132" y1="132" :x2="point.x" :y2="point.y" class="stroke-foreground" />
        <circle cx="132" cy="132" r="3" class="fill-foreground" />
        <circle :cx="point.x" :cy="point.y" r="14" class="stroke-foreground" />
      </svg>
      <dl
        class="absolute inset-x-0 bottom-14 grid justify-center font-mono text-xs text-muted-foreground tabular-nums"
      >
        <div class="flex gap-2">
          <dt>value</dt>
          <dd class="text-foreground">{{ value }}</dd>
        </div>
        <div class="flex gap-2">
          <dt>getAngle</dt>
          <dd class="text-foreground">{{ angle }}</dd>
        </div>
      </dl>
    </template>

    <ul v-else class="grid h-full grid-cols-2 gap-3 p-3">
      <li v-for="swatch in SWATCHES" :key="swatch.token" class="flex flex-col gap-1">
        <span :class="swatch.class" class="flex-1 rounded-2xl" />
        <span class="ps-1 font-mono text-xs text-muted-foreground">--{{ swatch.token }}</span>
      </li>
    </ul>
  </div>
</template>

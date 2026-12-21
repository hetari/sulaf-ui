<script setup lang="ts">
import {
  tryOnMounted,
  useIntersectionObserver,
  useMediaQuery,
  useMounted,
  useMutationObserver,
} from "@vueuse/core";

import TeardownCode from "./TeardownCode.vue";
import TeardownPlane from "./TeardownPlane.vue";
import type { SourceFile } from "./types";

const props = defineProps<{ files: SourceFile[] }>();
const model = defineModel<number[]>({ required: true });

const LAYERS = [
  {
    id: "surface",
    title: "What you see",
    text: "A rail, an arc over it and a thumb, drawn in SVG and HTML. Each is a part you place yourself, so you can leave one out, add a second thumb or draw your own.",
    files: ["AngleSliderTrack.vue"],
    templateOnly: true,
    mark: "stroke-",
  },
  {
    id: "behavior",
    title: "How it moves",
    text: "useAngleSlider turns a pointer or an arrow key into a value, and mirrors the dial for right to left. context.ts hands that value to the parts. Neither file holds a class name.",
    files: ["useAngleSlider.ts", "context.ts"],
    templateOnly: false,
    mark: undefined,
  },
  {
    id: "tokens",
    title: "What colors it",
    text: "No color is written into the dial. It asks your theme for primary, muted and background, so it looks like the app it lands in.",
    files: ["AngleSliderRange.vue"],
    templateOnly: true,
    mark: "stroke-primary",
  },
] as const;

const TOKENS = [
  { name: "--primary", use: "Arc and thumb edge" },
  { name: "--muted", use: "Rail" },
  { name: "--background", use: "Thumb fill" },
  { name: "--muted-foreground", use: "Number, until you restyle it" },
  { name: "--ring", use: "Halo on hover and focus" },
];

// Read from the page, so the list follows the theme of the reader. Read only: `useCssVar` writes
// each value back as an inline style on `<html>`, which keeps it after the theme changes.
const root = computed(() => (import.meta.client ? document.documentElement : null));
const values = shallowRef<string[]>([]);
function readTokens() {
  const style = getComputedStyle(document.documentElement);
  values.value = TOKENS.map(({ name }) => style.getPropertyValue(name).trim());
}
tryOnMounted(readTokens);
useMutationObserver(root, readTokens, { attributeFilter: ["class", "style"] });

const fileOf = (name: string) => props.files.find((file) => file.name === name);

/*
 * The server, small screens and reduced motion get the layers laid flat, each beside its file.
 * A wide screen gets one stack that comes apart as the chapters pass the middle.
 */
const mounted = useMounted();
const wide = useMediaQuery("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
const stacked = computed(() => mounted.value && wide.value);

/** 0 is the assembled dial, then one step for each layer. */
const step = shallowRef(0);
const intro = useTemplateRef<HTMLElement>("intro");
const chapters = useTemplateRef<HTMLElement[]>("chapters");
useIntersectionObserver(
  () => [intro.value, ...(chapters.value ?? [])],
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) step.value = Number((entry.target as HTMLElement).dataset.step);
    }
  },
  { rootMargin: "-50% 0px -50% 0px" },
);
</script>

<template>
  <section
    id="teardown"
    aria-label="The layers of the Angle Slider"
    :class="stacked && 'grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-12'"
    class="scroll-mt-20"
  >
    <div
      v-if="stacked"
      class="sticky top-(--header-height) flex h-[calc(100svh-var(--header-height))] flex-col justify-between gap-4 self-start py-6"
    >
      <div
        aria-hidden="true"
        class="stack relative min-h-0 flex-1"
        :data-apart="step > 0 || undefined"
      >
        <div dir="ltr" class="rig">
          <div
            v-for="(layer, index) in LAYERS"
            :key="layer.id"
            class="plane"
            :style="{ '--depth': 1 - index }"
            :data-dim="(step > 0 && step !== index + 1) || undefined"
            :data-under="index > 0 || undefined"
          >
            <TeardownPlane v-model="model" :layer="layer.id" />
          </div>
        </div>
      </div>

      <nav aria-label="Layers" class="flex flex-col items-start">
        <a
          v-for="(layer, index) in LAYERS"
          :key="layer.id"
          :href="`#layer-${layer.id}`"
          :aria-current="step === index + 1 ? 'step' : undefined"
          class="rounded-sm py-1 text-sm text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=step]:font-medium aria-[current=step]:text-foreground"
        >
          {{ layer.title }}
        </a>
      </nav>
    </div>

    <div class="flex min-w-0 flex-col" :class="!stacked && 'gap-16 md:gap-24'">
      <div
        v-if="stacked"
        ref="intro"
        data-step="0"
        class="flex min-h-[70svh] flex-col justify-center gap-3"
      >
        <h2 class="text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          From outside it is one dial
        </h2>
        <p class="max-w-[40ch] text-lg leading-[1.55] text-pretty text-muted-foreground">
          Keep scrolling and it comes apart into
          <span class="text-foreground">three layers</span>, each next to the code that makes it.
        </p>
      </div>

      <article
        v-for="(layer, index) in LAYERS"
        :id="`layer-${layer.id}`"
        :key="layer.id"
        ref="chapters"
        :data-step="index + 1"
        class="min-w-0 scroll-mt-20"
        :class="
          stacked
            ? 'flex min-h-[90svh] flex-col justify-center gap-6 py-12'
            : 'grid items-start gap-6 md:grid-cols-[264px_minmax(0,1fr)] md:gap-10'
        "
      >
        <div class="flex min-w-0 flex-col gap-3" :class="!stacked && 'md:col-span-2'">
          <h2 class="text-4xl leading-[1.08] font-medium tracking-[-0.03em]">{{ layer.title }}</h2>
          <p class="max-w-[52ch] text-lg leading-[1.55] text-pretty text-muted-foreground">
            {{ layer.text }}
          </p>
        </div>

        <TeardownPlane
          v-if="!stacked"
          v-model="model"
          :layer="layer.id"
          class="max-md:justify-self-center"
        />

        <div class="flex min-w-0 flex-col gap-4">
          <dl v-if="layer.id === 'tokens'" class="flex flex-col">
            <div
              v-for="(token, row) in TOKENS"
              :key="token.name"
              class="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 rounded-xl px-3 py-2 odd:bg-muted/60"
            >
              <dt dir="ltr" class="truncate text-start font-mono text-sm">{{ token.name }}</dt>
              <dd dir="ltr" class="min-w-16 text-end font-mono text-sm tabular-nums">
                {{ values[row] }}
              </dd>
              <dd class="col-span-2 text-xs text-muted-foreground">{{ token.use }}</dd>
            </div>
          </dl>

          <template v-for="name in layer.files" :key="name">
            <TeardownCode
              v-if="fileOf(name)"
              :file="fileOf(name)!"
              :template-only="layer.templateOnly"
              :mark="layer.mark"
            />
          </template>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
/* One stack in an isometric view. Flat while assembled, so it reads as the finished dial. */
.rig {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 16.5rem;
  height: 16.5rem;
  transform-style: preserve-3d;
  transform: rotateX(0deg) rotateZ(0deg);
  transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.plane {
  position: absolute;
  inset: 0;
  transform: translateZ(calc(var(--depth) * 1px));
  transition:
    transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 240ms ease-out;
}

.plane[data-under] {
  opacity: 0;
}

.stack[data-apart] .rig {
  transform: rotateX(55deg) rotateZ(-40deg);
}

/* The gap between layers shrinks on a short window. */
.stack[data-apart] .plane {
  transform: translateZ(calc(var(--depth) * min(10rem, 18svh)));
  opacity: 1;
}

.stack[data-apart] .plane[data-dim] {
  opacity: 0.35;
}
</style>

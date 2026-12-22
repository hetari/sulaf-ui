<script setup lang="ts" generic="T">
import { cn } from "@sulaf/ui/lib/utils";
import {
  reactiveOmit,
  useDocumentVisibility,
  useMounted,
  usePreferredReducedMotion,
  useTimeoutFn,
} from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed, shallowRef, watch } from "vue";

import { inlineMediaTransition } from "./motion";
import type { InlineMediaEmits, InlineMediaProps, InlineMediaSlots } from "./types";

const props = withDefaults(defineProps<InlineMediaProps<T>>(), {
  as: "span",
  defaultIndex: 0,
  interval: 2500,
  pauseOnHover: true,
  shape: "square",
  variant: "default",
  transition: "blur",
  duration: 500,
  disableAnimation: false,
});
defineEmits<InlineMediaEmits>();
defineSlots<InlineMediaSlots<T>>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "items",
    "index",
    "defaultIndex",
    "interval",
    "pauseOnHover",
    "shape",
    "variant",
    "transition",
    "duration",
    "disableAnimation",
    "label",
    "class",
  ),
);

// `default: undefined` stops Vue from turning an absent `index` into a number.
const model = defineModel<number | undefined>("index", { default: undefined });

// Without `items`, the slot is the one item.
const frames = computed(() => (props.items?.length ? props.items : [undefined]) as T[]);
// An index past either end wraps around.
const active = computed(() => {
  const count = frames.value.length;
  return (((model.value ?? props.defaultIndex) % count) + count) % count;
});

const hovered = shallowRef(false);
const mounted = useMounted();
const visibility = useDocumentVisibility();
const reducedMotion = usePreferredReducedMotion();
const playing = computed(
  () =>
    mounted.value &&
    visibility.value === "visible" &&
    frames.value.length > 1 &&
    props.interval > 0 &&
    !props.disableAnimation &&
    reducedMotion.value !== "reduce" &&
    !(props.pauseOnHover && hovered.value),
);

const { start, stop } = useTimeoutFn(
  () => (model.value = (active.value + 1) % frames.value.length),
  () => props.interval,
  { immediate: false },
);

// A change from outside also starts the wait again, so the new item gets its full time.
watch(
  [playing, active, () => props.interval],
  () => {
    stop();
    if (playing.value) start();
  },
  { flush: "post" },
);

const classes = computed(() => inlineMediaTransition(props.transition));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="inline-media"
    :data-shape="shape"
    :data-variant="variant"
    :data-transition="transition"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : true"
    :class="
      cn(
        'relative isolate inline-block shrink-0 overflow-hidden leading-none select-none',
        shape === 'square' && 'size-[0.9em] rounded-[0.22em] align-[-0.09em]',
        shape === 'portrait' && 'h-[0.85em] w-[0.62em] rounded-[0.2em] align-[-0.07em]',
        shape === 'pill' && 'h-[0.78em] w-[1.8em] rounded-full align-[-0.04em]',
        shape === 'circle' && 'size-[0.8em] rounded-full align-[-0.05em]',
        variant === 'default' ? 'bg-muted' : 'bg-card text-card-foreground border shadow-sm',
        transition === 'flip' && 'perspective-[3em]',
        props.class,
      )
    "
    :style="{ '--inline-media-duration': `${duration}ms` }"
    @pointerenter="(event: PointerEvent) => (hovered = event.pointerType === 'mouse')"
    @pointerleave="hovered = false"
  >
    <!-- Every item stays in the page, so the next picture is loaded before it shows. -->
    <Transition
      v-for="(item, position) in frames"
      :key="position"
      v-bind="classes"
      :css="!disableAnimation"
    >
      <span
        v-show="position === active"
        data-slot="inline-media-item"
        :data-state="position === active ? 'active' : 'inactive'"
        class="absolute inset-0 grid place-items-center text-[0.6em] backface-hidden [&>:is(img,video)]:m-0 [&>:is(img,video)]:size-full [&>:is(img,video)]:max-w-none [&>:is(img,video)]:object-cover"
      >
        <slot :item="item" :index="position" />
      </span>
    </Transition>
  </Primitive>
</template>

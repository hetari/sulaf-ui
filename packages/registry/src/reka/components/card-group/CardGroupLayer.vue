<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { usePreferredReducedMotion, useTimeoutFn } from "@vueuse/core";
import { cva } from "class-variance-authority";
import { animate, motion, useMotionValue } from "motion-v";
import { computed, ref, useTemplateRef, watch } from "vue";

import { useCardGroupContext } from "./context";
import { space } from "./space";
import type { CardGroupVariant } from "./types";

const props = defineProps<{ index: number; count: number }>();

const group = useCardGroupContext();

// The active card takes the top place, and the cards that were above it move down by one.
const active = computed(() => group.active ?? props.count - 1);
const place = computed(() => {
  if (props.index === active.value) return props.count - 1;
  return props.index > active.value ? props.index - 1 : props.index;
});

// Bringing a card to the top: every layer springs to its new place, while the picked card lifts
// clear of the pile and drops back on it. The layers swap their order at the top of the lift, while
// nothing covers the picked card. Springs keep their speed when another pick interrupts them.
const LIFT = 200;
const settle = { type: "spring", duration: 0.5, bounce: 0.15 } as const;
const offset = useMotionValue(place.value - (props.count - 1) / 2);
const rise = useMotionValue(0);
const stretch = useMotionValue(1);
const order = ref(place.value);
const content = useTemplateRef<HTMLDivElement>("content");
const reducedMotion = usePreferredReducedMotion();
const { start: swapLater, stop: cancelSwap } = useTimeoutFn(
  () => (order.value = place.value),
  LIFT,
  { immediate: false },
);
const { isPending: moving, start: startMoving } = useTimeoutFn(() => {}, LIFT + 500, {
  immediate: false,
});

// Only the newest pick may finish its lift.
let pick = 0;
async function jump(height: number) {
  const current = ++pick;
  const up = { duration: LIFT / 1000, ease: [0.61, 1, 0.88, 1] as const };
  animate(stretch, 1.04, up);
  await animate(rise, -height, up);
  if (current !== pick) return;
  animate(stretch, 1, settle);
  animate(rise, 0, { type: "spring", duration: 0.55, bounce: 0.25 });
}

watch(
  () => [active.value, place.value, props.count] as const,
  ([top, to], [wasTop, from]) => {
    const target = to - (props.count - 1) / 2;
    const still =
      group.disableAnimation ||
      reducedMotion.value === "reduce" ||
      group.instant === top ||
      top === wasTop;
    cancelSwap();
    if (still) {
      order.value = to;
      offset.jump(target);
      return;
    }
    startMoving();
    swapLater();
    animate(offset, target, settle);
    const element = content.value;
    if (props.index !== top || to === from || !element) return;
    // The other cards are still on their way, so the picked one rises a little further.
    const gap = Number(getComputedStyle(element).getPropertyValue("--space")) || 0;
    void jump(element.offsetHeight + ((to - from) * gap) / 2);
  },
);

function onKeydown(event: KeyboardEvent) {
  // Keys pressed on a control inside the card belong to that control.
  if (event.target !== event.currentTarget) return;
  event.preventDefault();
  group.select(props.index, true);
}

// A click made by the keyboard, on a control inside the card, has no click count.
function onClick(event: MouseEvent) {
  if (group.selectable) group.select(props.index, event.detail === 0);
}

// Where a layer sits. `--offset` counts from the middle card, `--space` is the current gap, and
// `--dir` mirrors the sideways motion in right-to-left layouts.
const plane = cva("", {
  variants: {
    variant: {
      isometric:
        "[transform:rotateX(var(--tilt))_rotateZ(calc(var(--rotate)*var(--dir)))_translateZ(calc(var(--offset)*var(--space)*1px))]",
      // The pivot is one card height below the card, so the cards open in an arc.
      fan: "origin-[50%_200%] [transform:rotate(calc(var(--offset)*var(--space)*var(--dir)*0.2deg))]",
      cascade:
        "[transform:translate(calc(var(--offset)*var(--space)*var(--dir)*0.75px),calc(var(--offset)*var(--space)*1px))]",
      stack: "[transform:translateY(calc(var(--offset)*var(--space)*1px))]",
      wallet: "[transform:translateY(calc(var(--offset)*var(--space)*1px))]",
    } satisfies Record<CardGroupVariant, string>,
  },
});

// How far the pointed card slides out. `cascade` and `stack` cards show only a strip of the card
// behind, so they slide less and do not cover it.
const lift: Record<CardGroupVariant, string> = {
  isometric:
    "group-hover/layer:-translate-y-1/5 group-focus-visible/layer:-translate-y-1/5 has-[:focus-visible]:-translate-y-1/5",
  fan: "group-hover/layer:-translate-y-1/5 group-focus-visible/layer:-translate-y-1/5 has-[:focus-visible]:-translate-y-1/5",
  cascade:
    "group-hover/layer:-translate-y-[8%] group-focus-visible/layer:-translate-y-[8%] has-[:focus-visible]:-translate-y-[8%]",
  stack:
    "group-hover/layer:-translate-y-[8%] group-focus-visible/layer:-translate-y-[8%] has-[:focus-visible]:-translate-y-[8%]",
  wallet:
    "group-hover/layer:-translate-y-[12%] group-focus-visible/layer:-translate-y-[12%] has-[:focus-visible]:-translate-y-[12%]",
};

// The gaps between entrances shrink, so the cards land as one wave and not as a queue.
const delay = computed(() => {
  const step = Math.min(props.index, 5);
  return step * 60 - 5 * step * (step - 1);
});
</script>

<template>
  <!--
    Three layers, one job each, so no two motions write the same property:
    the first one places the card for the variant, the next one slides a card out,
    and the last one lands it on first paint.
  -->
  <motion.div
    data-slot="card-group-item"
    :data-index="index"
    :class="
      cn(
        'group/layer rounded-xl outline-ring [grid-area:1/1] [--dir:1] rtl:[--dir:-1] focus-visible:outline-2 focus-visible:outline-offset-2',
        group.selectable && 'cursor-pointer',
        space(group),
        plane({ variant: group.variant }),
        !group.disableAnimation &&
          (moving
            ? '' // The spring drives every frame, so a CSS transition would only lag behind it.
            : 'ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[transform] motion-safe:duration-160'),
        !group.disableAnimation &&
          !moving &&
          group.expandOnHover &&
          'motion-safe:group-hover/card-group:duration-240',
      )
    "
    :tabindex="group.selectable ? 0 : undefined"
    :aria-current="group.selectable && index === active ? 'true' : undefined"
    @click="onClick"
    @keydown.enter="group.selectable && onKeydown($event)"
    @keydown.space="group.selectable && onKeydown($event)"
    :style="{ '--offset': offset, zIndex: order }"
  >
    <motion.div
      :style="{ y: rise, scale: stretch }"
      :class="
        cn(
          group.expandOnHover && lift[group.variant],
          group.selectable && 'group-active/layer:scale-[0.97]',
          !group.disableAnimation &&
            'ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[translate,scale] motion-safe:duration-160 motion-safe:group-hover/layer:duration-240',
        )
      "
    >
      <div
        ref="content"
        :class="
          cn(
            !group.disableAnimation &&
              'delay-(--delay) duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[translate,opacity] motion-safe:starting:-translate-y-1/4 motion-safe:starting:opacity-0',
          )
        "
        :style="{ '--delay': `${delay}ms` }"
      >
        <slot />
      </div>
    </motion.div>
  </motion.div>
</template>

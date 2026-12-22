<script setup lang="ts">
import {
  arrow,
  autoUpdate,
  flip,
  hide,
  limitShift,
  offset,
  shift,
  useFloating,
} from "@floating-ui/vue";
import type { Middleware, Placement } from "@floating-ui/vue";
import { cn } from "@sulaf/ui/lib/utils";
import {
  isClient,
  onClickOutside,
  onKeyStroke,
  tryOnBeforeUnmount,
  tryOnMounted,
  tryOnUnmounted,
  useEventListener,
  useTimeoutFn,
  whenever,
} from "@vueuse/core";
import { FocusScope, useId } from "reka-ui";
import type { FocusOutsideEvent, PointerDownOutsideEvent } from "reka-ui";
import { computed, shallowRef, useTemplateRef } from "vue";
import type { CSSProperties } from "vue";

import { provideTourStepContext, useTourContext } from "./context";
import type { TourAlign, TourSide, TourStepProps } from "./types";

// The part of a step that is on screen. `TourStep` mounts it only while the step is current,
// so Floating UI and the listeners below exist for one step at a time, not for all of them.
// `Presence` keeps it while the tour fades out. It must then ignore the user.
// `data-reka-popper-content-wrapper` makes `Presence` wait for the step, not for its wrapper.
defineOptions({ inheritAttrs: false });

const props = defineProps<TourStepProps & { index: number }>();

const root = useTourContext();

// A step with no element sits in the middle of the screen.
const centered = computed(() => !root.targetElement.value);

const floating = useTemplateRef<HTMLElement>("floating");
const arrowEl = shallowRef<HTMLElement | null>(null);

const side = computed<TourSide>(() => props.side ?? root.side.value);
const align = computed<TourAlign>(() => props.align ?? root.align.value);
const placement = computed<Placement>(() =>
  align.value === "center" ? side.value : `${side.value}-${align.value}`,
);

const middleware = computed(() => {
  const boundary = ([] as (Element | null | undefined)[])
    .concat(props.collisionBoundary)
    .filter((item): item is Element => Boolean(item));
  const detectOverflow = {
    padding: props.collisionPadding,
    ...(boundary.length && { boundary, altBoundary: true }),
  };

  return [
    offset({
      mainAxis: props.sideOffset ?? root.sideOffset.value,
      alignmentAxis: props.alignOffset ?? root.alignOffset.value,
    }),
    props.avoidCollisions &&
      shift({
        mainAxis: true,
        crossAxis: false,
        limiter: props.sticky === "partial" ? limitShift() : undefined,
        ...detectOverflow,
      }),
    props.avoidCollisions && flip(detectOverflow),
    arrowEl.value && arrow({ element: arrowEl.value, padding: props.arrowPadding }),
    props.hideWhenDetached && hide({ strategy: "referenceHidden", ...detectOverflow }),
  ].filter(Boolean) as Middleware[];
});

const {
  floatingStyles,
  placement: placed,
  middlewareData,
  isPositioned,
} = useFloating(root.targetElement, floating, {
  placement,
  middleware,
  strategy: "fixed",
  whileElementsMounted: autoUpdate,
});

const placedSide = computed(() => placed.value.split("-")[0] as TourSide);
const placedAlign = computed(() => (placed.value.split("-")[1] ?? "center") as TourAlign);
const isHidden = computed(
  () => props.hideWhenDetached && middlewareData.value.hide?.referenceHidden,
);

const style = computed<CSSProperties>(() => ({
  ...(centered.value
    ? { position: "fixed" as const, top: "50%", left: "50%", transform: "translate(-50%, -50%)" }
    : floatingStyles.value),
  // Hidden until the first position, so the step never flashes in the corner.
  opacity: !centered.value && !isPositioned.value ? 0 : undefined,
  visibility: isHidden.value ? ("hidden" as const) : undefined,
  pointerEvents: isHidden.value ? ("none" as const) : undefined,
}));

// The step moves away from its target, and goes back to it.
const FROM_TARGET: Record<TourSide, string> = {
  top: "origin-bottom motion-safe:slide-in-from-bottom-2 motion-safe:slide-out-to-bottom-2",
  right: "origin-left motion-safe:slide-in-from-left-2 motion-safe:slide-out-to-left-2", // rtl-ok
  bottom: "origin-top motion-safe:slide-in-from-top-2 motion-safe:slide-out-to-top-2",
  left: "origin-right motion-safe:slide-in-from-right-2 motion-safe:slide-out-to-right-2", // rtl-ok
};

// From one step to the next, the step glides from the place of the one before, with the highlight.
const glide = shallowRef<CSSProperties | null>(null);
function glideFrom(last: DOMRect) {
  // The wrapper, because the step itself is already scaled by its own entrance.
  const box = floating.value?.getBoundingClientRect();
  // The page still has to scroll to this step, so it fades in there.
  if (!box || box.bottom < 0 || box.top > window.innerHeight) return;
  glide.value = {
    "--tw-enter-translate-x": `${last.left - box.left}px`,
    "--tw-enter-translate-y": `${last.top - box.top}px`,
  } as CSSProperties;
}

let hideStep: (() => void) | undefined;
tryOnMounted(() => {
  hideStep = root.showStep();
  const last = root.lastStepBox.value;
  root.lastStepBox.value = null;
  if (!last) return;
  whenever(
    () => centered.value || isPositioned.value,
    () => glideFrom(last),
    { immediate: true, once: true, flush: "post" },
  );
});
tryOnBeforeUnmount(() => {
  if (!root.open.value || !root.animated.value) return;
  // Read in the middle of a glide too, so a fast click goes on from there.
  root.lastStepBox.value = floating.value?.firstElementChild?.getBoundingClientRect() ?? null;
});
tryOnUnmounted(() => hideStep?.());

const titleId = useId(undefined, "tour-title");
const descriptionId = useId(undefined, "tour-description");
provideTourStepContext({
  index: computed(() => props.index),
  centered,
  titleId,
  descriptionId,
  arrowEl,
  side: placedSide,
  arrowX: computed(() => middlewareData.value.arrow?.x),
  arrowY: computed(() => middlewareData.value.arrow?.y),
  // The arrow hides when it cannot point at the middle of the target.
  hideArrow: computed(() => middlewareData.value.arrow?.centerOffset !== 0),
});

// Dismissal. A click or focus on the target belongs to the page, not outside the step.
const ignore = computed(() => [floating.value, root.targetElement.value]);

// The click that opened the step must not close it, so outside clicks count from the next tick.
const { isPending: starting } = useTimeoutFn(() => {}, 0);

onKeyStroke(
  "Escape",
  (event) => {
    if (!root.open.value) return;
    root.contentHandlers.onEscapeKeyDown(event);
    if (!event.defaultPrevented) root.close();
  },
  { target: isClient ? document : undefined },
);

// The click that started the tour must not end it, so listening starts after it.
onClickOutside(
  floating,
  (originalEvent) => {
    if (starting.value || !root.open.value) return;
    const event = new CustomEvent("tour.pointerDownOutside", {
      cancelable: true,
      detail: { originalEvent },
    }) as PointerDownOutsideEvent;
    root.contentHandlers.onPointerDownOutside(event);
    root.contentHandlers.onInteractOutside(event);
    if (!event.defaultPrevented) root.close();
  },
  { ignore: [root.targetElement], detectIframe: true },
);

useEventListener(isClient ? document : undefined, "focusin", (originalEvent: FocusEvent) => {
  if (!root.open.value) return;
  const element = originalEvent.target;
  if (!(element instanceof Node) || ignore.value.some((item) => item?.contains(element))) return;
  const event = new CustomEvent("tour.focusOutside", {
    cancelable: true,
    detail: { originalEvent },
  }) as FocusOutsideEvent;
  root.contentHandlers.onFocusOutside(event);
  root.contentHandlers.onInteractOutside(event);
  if (!event.defaultPrevented) root.close();
});
</script>

<template>
  <div ref="floating" data-reka-popper-content-wrapper class="z-[60]" :style="style">
    <FocusScope
      as-child
      loop
      :present="root.open.value"
      :trapped="root.modal.value && root.open.value"
      @mount-auto-focus="root.contentHandlers.onOpenAutoFocus"
      @unmount-auto-focus="root.contentHandlers.onCloseAutoFocus"
    >
      <div
        v-bind="$attrs"
        role="dialog"
        data-slot="tour-step"
        :data-state="root.open.value ? 'open' : 'closed'"
        :inert="!root.open.value || undefined"
        :data-side="placedSide"
        :data-align="placedAlign"
        :aria-modal="root.modal.value || undefined"
        :aria-labelledby="titleId"
        :aria-describedby="descriptionId"
        :style="glide"
        :class="
          cn(
            'relative flex w-80 origin-center flex-col gap-4 rounded-xl border border-transparent bg-popover p-3 text-popover-foreground shadow-lg ring-[0.5px] ring-foreground/10 [@media(max-resolution:1dppx)]:ring-1 outline-none',
            !root.disableAnimation.value && [
              !centered && FROM_TARGET[placedSide],
              'ease-[cubic-bezier(0.16,1,0.3,1)] data-[state=closed]:animate-out data-[state=closed]:duration-125 data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95',
              glide
                ? [
                    'data-[state=open]:duration-300 data-[state=open]:ease-[cubic-bezier(0.77,0,0.175,1)] motion-safe:data-[state=open]:animate-in',
                    // The box stays the same one, so only its text fades in.
                    '*:data-[slot=tour-header]:animate-in *:data-[slot=tour-header]:duration-200 *:data-[slot=tour-header]:fade-in-0',
                  ]
                : 'data-[state=open]:animate-in data-[state=open]:duration-200 data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95',
            ],
            props.class,
          )
        "
      >
        <slot />
      </div>
    </FocusScope>
  </div>
</template>

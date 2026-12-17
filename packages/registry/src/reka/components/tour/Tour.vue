<script setup lang="ts">
import { isClient, useMounted, useScrollLock } from "@vueuse/core";
import { computed, shallowRef, watch } from "vue";

import { provideTourContext } from "./context";
import type { TourEmits, TourProps, TourStepRecord } from "./types";
import { useTourScroll } from "./useTourScroll";
import { useTourSpotlight } from "./useTourSpotlight";
import { useTourTarget } from "./useTourTarget";

// The root draws nothing: it keeps the state, and the parts draw the tour.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<TourProps>(), {
  defaultOpen: false,
  defaultValue: 0,
  modal: true,
  dismissible: true,
  spotlightPadding: 4,
  autoScroll: true,
  side: "bottom",
  sideOffset: 16,
  align: "center",
  alignOffset: 0,
});
const emit = defineEmits<TourEmits>();

const openModel = defineModel<boolean | undefined>("open", { default: undefined });
const open = computed({
  get: () => openModel.value ?? props.defaultOpen,
  set: (state) => (openModel.value = state),
});
const valueModel = defineModel<number | undefined>("value", { default: undefined });
const value = computed({
  get: () => valueModel.value ?? props.defaultValue,
  set: (state) => (valueModel.value = state),
});

// Parts draw only after mount. A tour that starts open then hydrates without a mismatch.
const mounted = useMounted();
const visible = computed(() => open.value && mounted.value);

// Steps are in the order of the page. One added later by `v-if` is moved to its place.
const steps = shallowRef<TourStepRecord[]>([]);
function registerStep(step: TourStepRecord) {
  steps.value = [...steps.value, step];
  return () => {
    steps.value = steps.value.filter((item) => item !== step);
  };
}
function sortSteps() {
  const sorted = [...steps.value].sort((a, b) => {
    const first = a.node();
    const second = b.node();
    if (!first || !second) return 0;
    return first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
  // Steps usually mount in order, so most calls change nothing and cause no render.
  if (sorted.some((step, i) => step !== steps.value[i])) steps.value = sorted;
}

const total = computed(() => steps.value.length);
const index = computed(() => Math.min(Math.max(value.value, 0), Math.max(total.value - 1, 0)));
const current = computed(() => steps.value[index.value]);
const required = computed(() => Boolean(current.value?.required()));

const targetElement = useTourTarget(() => current.value?.target(), open);
// Nothing is measured or listened to while the tour is closed.
const { rect: spotlightRect, clipPath } = useTourSpotlight(
  () => (open.value ? targetElement.value : null),
  () => props.spotlightPadding,
);
useTourScroll(targetElement, () => open.value && props.autoScroll, {
  behavior: () => props.scrollBehavior,
  offset: () => props.scrollOffset,
});

const locked = useScrollLock(isClient ? document.body : null);
watch([open, () => props.modal], ([isOpen, modal]) => (locked.value = isOpen && modal), {
  immediate: true,
});

function goTo(target: number) {
  if (target < 0 || target >= total.value) return;
  value.value = target;
}
function close() {
  open.value = false;
}
function next() {
  if (index.value < total.value - 1) return goTo(index.value + 1);
  emit("complete");
  close();
}
function skip() {
  if (required.value) return;
  emit("skip");
  close();
}

// Give focus back to where it was, and start the next tour at the first step.
let returnFocus: HTMLElement | null = null;
watch(open, (isOpen) => {
  if (isOpen) returnFocus = document.activeElement as HTMLElement | null;
  else value.value = props.defaultValue;
});

function onCloseAutoFocus(event: Event) {
  emit("closeAutoFocus", event);
  // A change of step also closes a popover. Only the end of the tour gives focus back.
  if (open.value) return;
  if (!event.defaultPrevented && returnFocus) {
    event.preventDefault();
    returnFocus.focus({ preventScroll: true });
  }
  returnFocus = null;
}

provideTourContext({
  open,
  visible,
  value: index,
  total,
  isFirst: computed(() => index.value === 0),
  isLast: computed(() => index.value === total.value - 1),
  modal: computed(() => props.modal),
  side: computed(() => props.side),
  sideOffset: computed(() => props.sideOffset),
  align: computed(() => props.align),
  alignOffset: computed(() => props.alignOffset),
  targetElement,
  spotlightRect,
  clipPath,
  steps,
  registerStep,
  sortSteps,
  next,
  prev: () => goTo(index.value - 1),
  goTo,
  close,
  skip,
  required,
  contentHandlers: {
    onEscapeKeyDown(event) {
      emit("escapeKeyDown", event);
      if (required.value) event.preventDefault();
    },
    onPointerDownOutside(event) {
      emit("pointerDownOutside", event);
    },
    // Tabbing out of a non-modal step does not end the tour.
    onFocusOutside(event) {
      emit("focusOutside", event);
      event.preventDefault();
    },
    onInteractOutside(event) {
      emit("interactOutside", event);
      if (!props.dismissible || required.value) event.preventDefault();
    },
    onOpenAutoFocus: (event) => emit("openAutoFocus", event),
    onCloseAutoFocus,
  },
});
</script>

<template>
  <slot :open="open" :value="index" :total="total" />
</template>

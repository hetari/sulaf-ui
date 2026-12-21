<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed, shallowRef, watch } from "vue";

import { provideSignaturePadContext } from "./context";
import { toImage, toSvg } from "./image";
import SignaturePadCanvas from "./SignaturePadCanvas.vue";
import SignaturePadClear from "./SignaturePadClear.vue";
import type { SignaturePadEmits, SignaturePadFormat, SignaturePadProps } from "./types";

const props = withDefaults(defineProps<SignaturePadProps>(), {
  as: "div",
  format: "png",
  size: 4,
  thinning: 0.5,
  smoothing: 0.5,
  streamline: 0.5,
});
const emits = defineEmits<SignaturePadEmits>();

defineSlots<{
  /** Replaces the drawing area and the Clear button. */
  default?: (props: {
    /** True when nothing is drawn. */
    empty: boolean;
  }) => unknown;
}>();

const model = defineModel<string[]>();
const paths = computed(() => model.value ?? props.defaultValue ?? []);
const canvas = shallowRef<Element>();

const imageOptions = () => ({
  width: canvas.value?.clientWidth || 300,
  height: canvas.value?.clientHeight || 150,
  color: props.penColor ?? "#000000",
  background: props.backgroundColor,
});

/** The signature as an SVG string. Empty when nothing is drawn. */
const toSVG = () => (paths.value.length ? toSvg(paths.value, imageOptions()) : "");

/** The signature as a data URL, in `format` or the one you pass. Empty when nothing is drawn. */
async function toDataURL(format: SignaturePadFormat = props.format, drawing = paths.value) {
  return drawing.length ? toImage(drawing, format, imageOptions()) : "";
}

async function add(path: string) {
  // The new value is not back from the parent yet, so the image is made from `next`.
  const next = [...paths.value, path];
  model.value = next;
  emits("drawEnd", await toDataURL(props.format, next));
}

const undo = () => {
  if (paths.value.length) model.value = paths.value.slice(0, -1);
};
const clear = () => {
  if (paths.value.length) model.value = [];
};

const formValue = shallowRef("");
watch(
  [paths, canvas, () => [props.format, props.penColor, props.backgroundColor].join()],
  async () => {
    // There is no canvas on the server, and `Image` only exists in the browser.
    if (!props.name || !canvas.value) return;
    const drawing = paths.value;
    const image = await toDataURL(props.format, drawing);
    if (drawing === paths.value) formValue.value = image;
  },
);

provideSignaturePadContext({
  paths,
  editable: computed(() => !props.disabled && !props.readonly),
  disabled: computed(() => Boolean(props.disabled)),
  penColor: computed(() => props.penColor),
  stroke: computed(() => ({
    size: props.size,
    thinning: props.thinning,
    smoothing: props.smoothing,
    streamline: props.streamline,
  })),
  setCanvas: (element) => (canvas.value = element),
  start: () => emits("drawStart"),
  add,
  undo,
  clear,
});

defineExpose({ clear, undo, toSVG, toDataURL });
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="signature-pad"
    :data-empty="paths.length ? undefined : ''"
    :data-disabled="disabled ? '' : undefined"
    :class="cn('flex w-full flex-col gap-2', props.class)"
  >
    <slot :empty="!paths.length">
      <SignaturePadCanvas />
      <SignaturePadClear class="self-end" />
    </slot>
    <input
      v-if="name"
      :name="name"
      :value="formValue"
      :required="required"
      :disabled="disabled"
      tabindex="-1"
      aria-hidden="true"
      class="sr-only"
    />
  </Primitive>
</template>

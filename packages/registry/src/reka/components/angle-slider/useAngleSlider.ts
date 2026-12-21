import { useDirection } from "reka-ui";
import { type Ref, computed, toRef } from "vue";

import type { AngleSliderResolvedProps } from "./context";
import {
  getClosestIndex,
  getPosition,
  getStep,
  getSweep,
  getValueAtPoint,
  snapValue,
} from "./geometry";
import { useGlide } from "./useGlide";

/** Arrow and page keys, with the way they move a thumb. */
const STEP_KEYS: Record<string, 1 | -1> = {
  ArrowUp: 1,
  ArrowRight: 1,
  PageUp: 1,
  ArrowDown: -1,
  ArrowLeft: -1,
  PageDown: -1,
};

export function useAngleSlider(
  props: AngleSliderResolvedProps,
  model: Ref<number[] | undefined>,
  commitValue: (values: number[]) => void,
) {
  const direction = useDirection(toRef(props, "dir"));
  const rtl = computed(() => direction.value === "rtl");
  const values = computed(() => model.value ?? props.defaultValue ?? [props.min]);
  const step = computed(() => getStep(props.step));
  const { drawnValues, skipGlide } = useGlide(values, () => props.disableAnimation);
  const gap = computed(() => props.minStepsBetweenThumbs * step.value);

  function getAngle(value: number) {
    const position = getPosition(value, props.min, props.max, props.inverted);
    return props.startAngle + position * getSweep(props.startAngle, props.endAngle);
  }

  function getLimits(index: number): [number, number] {
    const before = values.value[index - 1];
    const after = values.value[index + 1];
    const snap = (value: number) => snapValue(value, props.min, props.max, props.step);
    return [
      before === undefined ? props.min : snap(before + gap.value),
      after === undefined ? props.max : snap(after - gap.value),
    ];
  }

  function focusThumb(root: Element | null, index: number) {
    root?.querySelector<HTMLElement>(`[data-thumb-index="${index}"]`)?.focus();
  }

  /** Moves one thumb and returns its new index, because the values stay sorted. */
  function updateValue(
    value: number,
    index: number,
    { commit = false, glide = false }: { commit?: boolean; glide?: boolean } = {},
  ) {
    if (props.disabled || index < 0 || index >= values.value.length) return index;

    const snapped = snapValue(value, props.min, props.max, props.step);
    const next = [...values.value];
    next[index] = snapped;
    next.sort((a, b) => a - b);
    // Allow for float noise, such as 0.3 - 0.2.
    if (
      gap.value > 0 &&
      next.some((other, i) => i > 0 && other - next[i - 1]! < gap.value - 1e-9)
    ) {
      return index;
    }
    if (String(next) === String(values.value)) return index;

    // Stay on the same thumb when two values meet.
    const nextIndex = next[index] === snapped ? index : next.indexOf(snapped);
    model.value = next;
    // Keys and drags repeat fast, so the thumb stays with them.
    if (!glide) skipGlide();
    if (commit) commitValue(next);
    return nextIndex;
  }

  /** The value a key asks for, or `undefined` for a key the slider does not use. */
  function getKeyValue(key: string, shift: boolean, index: number) {
    // Home and End go as far as the neighbor thumb allows.
    if (key === "Home") return getLimits(index)[0];
    if (key === "End") return getLimits(index)[1];

    const stepDirection = STEP_KEYS[key];
    if (!stepDirection) return;
    // Up always adds. Left and right follow the way the dial runs.
    const flip = (key === "ArrowLeft" || key === "ArrowRight") && rtl.value !== props.inverted;
    const size = shift || key.startsWith("Page") ? 10 : 1;
    return values.value[index]! + (flip ? -stepDirection : stepDirection) * step.value * size;
  }

  function onThumbKeydown(event: KeyboardEvent, index: number) {
    // Leave browser shortcuts alone, such as Alt + Left arrow for "Back".
    if (props.disabled || event.altKey || event.ctrlKey || event.metaKey) return;

    const value = getKeyValue(event.key, event.shiftKey, index);
    if (value === undefined) return;
    event.preventDefault();
    const nextIndex = updateValue(value, index, { commit: true });
    if (nextIndex === index) return;
    const thumb = event.currentTarget as Element;
    focusThumb(thumb.closest('[data-slot="angle-slider"]'), nextIndex);
  }

  let drag: { pointerId: number; index: number; start: string } | undefined;

  function getPointerValue(event: PointerEvent) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    return getValueAtPoint(
      event.clientX - rect.left - rect.width / 2,
      event.clientY - rect.top - rect.height / 2,
      { ...props, rtl: rtl.value },
    );
  }

  function onPointerdown(event: PointerEvent) {
    // A second pointer cannot take over a drag.
    if (props.disabled || event.button !== 0 || drag) return;
    event.preventDefault();

    const start = String(values.value);
    const root = event.currentTarget as HTMLElement;
    const thumb = (event.target as Element).closest<HTMLElement>("[data-thumb-index]");
    let index = thumb ? Number(thumb.dataset.thumbIndex) : undefined;
    // A press on a thumb only grabs it. A press elsewhere moves the closest thumb there.
    if (index === undefined) {
      const value = getPointerValue(event);
      index = updateValue(value, getClosestIndex(values.value, value), { glide: true });
    }

    drag = { pointerId: event.pointerId, index, start };
    root.setPointerCapture(event.pointerId);
    focusThumb(root, index);
  }

  function onPointermove(event: PointerEvent) {
    if (drag?.pointerId !== event.pointerId) return;
    const index = updateValue(getPointerValue(event), drag.index);
    if (index !== drag.index) focusThumb(event.currentTarget as Element, index);
    drag.index = index;
  }

  // Fires after `pointerup` and `pointercancel`.
  function onLostpointercapture(event: PointerEvent) {
    if (drag?.pointerId !== event.pointerId) return;
    if (drag.start !== String(values.value)) commitValue(values.value);
    drag = undefined;
  }

  return {
    values,
    drawnValues,
    direction,
    rtl,
    getAngle,
    getLimits,
    onThumbKeydown,
    onPointerdown,
    onPointermove,
    onLostpointercapture,
  };
}

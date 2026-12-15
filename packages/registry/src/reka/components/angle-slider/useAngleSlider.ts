import { type ComputedRef, type Ref, computed } from "vue";

import { getStep, snapValue } from "./geometry";
import type { AngleSliderProps } from "./types";

type Props = AngleSliderProps &
  Required<Pick<AngleSliderProps, "min" | "max" | "step" | "minStepsBetweenThumbs">>;

/** Keys that move a thumb, with the way they move it in left-to-right layouts. */
const STEP_KEYS: Record<string, 1 | -1> = {
  ArrowUp: 1,
  ArrowRight: 1,
  PageUp: 1,
  ArrowDown: -1,
  ArrowLeft: -1,
  PageDown: -1,
};

export function useAngleSlider(
  props: Props,
  model: Ref<number[] | undefined>,
  commitValue: (values: number[]) => void,
  rtl: ComputedRef<boolean>,
) {
  const values = computed(() => model.value ?? props.defaultValue ?? [props.min]);
  const thumbs = new Map<number, HTMLElement>();
  const step = computed(() => getStep(props.step));

  /** Moves one thumb and returns its new index, because the values stay sorted. */
  function updateValue(value: number, index: number, commit = false) {
    if (props.disabled || index < 0 || index >= values.value.length) return index;

    const snapped = snapValue(value, props.min, props.max, props.step);
    const next = [...values.value];
    next[index] = snapped;
    next.sort((a, b) => a - b);
    const gap = props.minStepsBetweenThumbs * step.value;
    // Allow for float noise, such as 0.3 - 0.2.
    if (gap > 0 && next.some((other, i) => i > 0 && other - next[i - 1]! < gap - 1e-9)) {
      return index;
    }
    if (String(next) === String(values.value)) return index;

    const nextIndex = next.indexOf(snapped);
    model.value = next;
    if (commit) commitValue(next);
    if (nextIndex !== index) thumbs.get(nextIndex)?.focus();
    return nextIndex;
  }

  function onThumbKeydown(event: KeyboardEvent, index: number) {
    if (props.disabled) return;

    if (event.key === "Home" || event.key === "End") {
      // The focused thumb goes as far as its neighbor allows.
      const gap = props.minStepsBetweenThumbs * step.value;
      const before = values.value[index - 1];
      const after = values.value[index + 1];
      if (event.key === "Home")
        updateValue(before === undefined ? props.min : before + gap, index, true);
      else updateValue(after === undefined ? props.max : after - gap, index, true);
    } else {
      let direction: number | undefined = STEP_KEYS[event.key];
      if (!direction) return;
      if (rtl.value && (event.key === "ArrowLeft" || event.key === "ArrowRight")) direction *= -1;
      if (props.inverted) direction *= -1;

      const large = event.shiftKey || event.key.startsWith("Page");
      const current = values.value[index];
      if (current !== undefined) {
        updateValue(current + direction * step.value * (large ? 10 : 1), index, true);
      }
    }
    event.preventDefault();
  }

  return { values, thumbs, updateValue, onThumbKeydown };
}

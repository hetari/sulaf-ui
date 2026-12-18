import { createContext, injectProgressRootContext } from "reka-ui";
import { type ComputedRef, type Ref, computed } from "vue";

export type CircularProgressContext = {
  size: Ref<number>;
  thickness: Ref<number>;
  /** Radius of the ring's centerline, shared by the track and the range. */
  radius: ComputedRef<number>;
  disableAnimation: Ref<boolean>;
};

export const [injectCircularProgressContext, provideCircularProgressContext] =
  createContext<CircularProgressContext>("CircularProgress");

/** Value from 0 to 100, or `undefined` while indeterminate. */
export function useCircularProgressPercentage(): ComputedRef<number | undefined> {
  const { modelValue, max } = injectProgressRootContext();
  return computed(() => {
    const value = modelValue?.value;
    return typeof value === "number" ? (value / max.value) * 100 : undefined;
  });
}

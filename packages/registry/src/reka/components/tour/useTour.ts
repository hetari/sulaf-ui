import { useTourContext } from "./context";

/**
 * Reads the state of the closest `Tour`, to build your own controls.
 * Call it in a component inside `Tour`.
 */
export function useTour() {
  const { open, value, total, isFirst, isLast, next, prev, goTo, close, skip } = useTourContext();
  return { open, value, total, isFirst, isLast, next, prev, goTo, close, skip };
}

import {
  refDebounced,
  tryOnMounted,
  tryOnScopeDispose,
  useElementSize,
  usePreferredReducedMotion,
  useRafFn,
  useResizeObserver,
  useWindowScroll,
  useWindowSize,
  watchThrottled,
} from "@vueuse/core";
import { computed, ref, shallowRef, watch } from "vue";
import type { Ref } from "vue";

import type { MasonryContext } from "./context";
import { createPositioner } from "./positioner";
import type { PositionerOptions } from "./positioner";
import type { MasonryGap } from "./types";

/** The props of `Masonry` with their defaults applied. */
export type MasonryOptions = {
  columnWidth: number;
  columnCount?: number;
  maxColumnCount?: number;
  gap: MasonryGap;
  linear: boolean;
  itemHeight: number;
  defaultWidth?: number;
  overscan: number;
  disableAnimation: boolean;
};

const RESIZE_DELAY = 300;
const SCROLL_DELAY = 80;

/** Measures the container, the window and the scroll, and keeps the positioner up to date. */
export function useMasonry(
  props: MasonryOptions,
  root: Ref<HTMLElement | undefined>,
): MasonryContext {
  // The window is measured again after a pause, so a drag on the edge does not lay out every frame.
  const windowSize = useWindowSize({
    initialWidth: props.defaultWidth ?? 0,
    initialHeight: 0,
    includeScrollbar: false,
  });
  const windowWidth = refDebounced(windowSize.width, RESIZE_DELAY);
  const windowHeight = refDebounced(windowSize.height, RESIZE_DELAY);
  const rootWidth = refDebounced(useElementSize(root).width, RESIZE_DELAY);

  // Width of the container, and its distance from the top of the page.
  const container = ref({ offset: 0, width: 0 });

  function measure() {
    const element = root.value;
    if (!element) return;

    const offset = element.getBoundingClientRect().top + window.scrollY;

    if (offset !== container.value.offset || element.offsetWidth !== container.value.width) {
      container.value = { offset, width: element.offsetWidth };
    }
  }

  tryOnMounted(measure);
  watch([windowWidth, windowHeight, rootWidth], measure);
  // Content above the grid can move it without a change of the grid or the window.
  useResizeObserver(() => globalThis.document?.body, measure);

  const options = computed<PositionerOptions>(() => {
    const gap = typeof props.gap === "object" ? props.gap : { column: props.gap, row: props.gap };
    return {
      width: container.value.width || windowWidth.value,
      columnWidth: props.columnWidth,
      columnGap: gap.column,
      rowGap: gap.row,
      columnCount: props.columnCount,
      maxColumnCount: props.maxColumnCount,
      linear: props.linear,
    };
  });

  const positioner = shallowRef(createPositioner(options.value));

  // A new layout, such as after a resize. It keeps the heights that are measured.
  watch(options, (next) => {
    const previous = positioner.value;
    const created = createPositioner(next);
    for (let index = 0; index < previous.size(); index++) {
      created.set(index, previous.get(index)?.height ?? 0);
    }
    positioner.value = created;
  });

  // The keys of the items, in the order of the positioner.
  let itemKeys: PropertyKey[] = [];

  // Items were removed, added or moved, so the heights follow their keys.
  function reconcile(keys: PropertyKey[]) {
    const added = new Set<PropertyKey>();
    const previous = positioner.value;
    const measured = previous.size();
    const before = itemKeys;
    itemKeys = keys;
    if (!before.slice(0, measured).some((key, index) => key !== keys[index])) return added;

    const heights = new Map<PropertyKey, number>();
    for (let index = 0; index < measured; index++) {
      heights.set(before[index]!, previous.get(index)?.height ?? 0);
    }

    // Place every item up to the last measured one. A new one gets a guess until it is measured.
    let count = 0;
    keys.forEach((key, index) => {
      if (heights.has(key)) count = index + 1;
    });

    const created = createPositioner(options.value);
    for (let index = 0; index < count; index++) {
      const key = keys[index]!;
      if (!heights.has(key)) added.add(key);
      created.set(index, heights.get(key) ?? props.itemHeight);
    }
    positioner.value = created;
    return added;
  }

  const layoutVersion = ref(0);
  const frame = useRafFn(
    () => {
      frame.pause();
      layoutVersion.value++;
    },
    { immediate: false },
  );

  const indexes = new WeakMap<Element, number>();
  let observer: ResizeObserver | undefined;

  // The height of an item changed, so the items below it move.
  function onResize(entries: ResizeObserverEntry[]) {
    const updates: number[] = [];
    for (const { target } of entries) {
      const index = indexes.get(target);
      if (index === undefined) continue;

      // A removed or `display: none` element reports 0, which is not its height.
      if (!target.isConnected || target.getClientRects().length === 0) continue;

      const height = (target as HTMLElement).offsetHeight;
      const item = positioner.value.get(index);
      if (item && height !== item.height) updates.push(index, height);
    }

    if (updates.length === 0) return;
    positioner.value.update(updates);
    layoutVersion.value++;
  }

  tryOnScopeDispose(() => observer?.disconnect());

  const reducedMotion = usePreferredReducedMotion();

  const { y } = useWindowScroll();
  const scrollY = ref(y.value);
  watchThrottled(
    y,
    (value) => {
      measure();
      scrollY.value = value;
    },
    { throttle: SCROLL_DELAY, leading: true, trailing: true },
  );

  return {
    positioner,
    columnWidth: computed(() => positioner.value.columnWidth),
    layoutVersion,
    scrollTop: computed(() => Math.max(0, scrollY.value - container.value.offset)),
    windowHeight,
    itemHeight: computed(() => props.itemHeight) as Ref<number>,
    overscan: computed(() => props.overscan) as Ref<number>,
    animated: computed(() => !props.disableAnimation && reducedMotion.value !== "reduce"),

    reconcile,

    register(index, element) {
      observer ??= new ResizeObserver(onResize);
      indexes.set(element, index);
      observer.observe(element);

      // Measure a new item once. The viewport renders again to place it.
      if (positioner.value.get(index) === undefined) {
        positioner.value.set(index, element.offsetHeight);
        frame.resume();
      }
    },

    unregister(element) {
      observer?.unobserve(element);
      indexes.delete(element);
    },
  };
}

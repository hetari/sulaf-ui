import {
  tryOnScopeDispose,
  useElementSize,
  useMediaQuery,
  useTimeoutFn,
  useWindowSize,
} from "@vueuse/core";
import { computed, ref, shallowRef, watch } from "vue";
import type { Ref } from "vue";

import { fitRect, resizeRect } from "./geometry";
import type { Limits } from "./geometry";
import { band, project, rubber, spring, tracker } from "./physics";
import type {
  FloatingPanelEdge,
  FloatingPanelPoint,
  FloatingPanelProps,
  FloatingPanelRect,
  FloatingPanelSize,
  FloatingPanelStage,
} from "./types";

export type FloatingPanelHandle = "move" | FloatingPanelEdge;

/** A drag, or the spring after it: how far the pointer took `handle` away from `start`. */
interface Motion {
  handle: FloatingPanelHandle;
  start: FloatingPanelRect;
  dx: number;
  dy: number;
}

interface Options {
  props: Readonly<
    Required<Pick<FloatingPanelProps, "defaultSize" | "minSize">> & FloatingPanelProps
  >;
  position: Ref<FloatingPanelPoint | undefined>;
  size: Ref<FloatingPanelSize | undefined>;
  stage: Readonly<Ref<FloatingPanelStage>>;
}

export type FloatingPanelWindow = ReturnType<typeof useFloatingPanelWindow>;

/** Position, size, dragging and resizing of the panel. */
export function useFloatingPanelWindow({ props, position, size, stage }: Options) {
  const viewport = useWindowSize({ includeScrollbar: false });
  const header = shallowRef<HTMLElement>();
  const { height: headerHeight } = useElementSize(header, undefined, { box: "border-box" });

  const limits = computed<Limits>(() => ({
    viewport: { width: viewport.width.value, height: viewport.height.value },
    min: props.minSize,
    max: props.maxSize,
    allowOverflow: props.allowOverflow ?? false,
  }));

  /** The rect of the `default` stage. A smaller window moves it on screen, but keeps the value. */
  const base = computed<FloatingPanelRect>(() => {
    const { width, height } = size.value ?? props.defaultSize;
    const point = position.value ??
      props.defaultPosition ?? {
        x: Math.round((viewport.width.value - width) / 2),
        y: Math.round((viewport.height.value - height) / 2),
      };
    return fitRect({ ...point, width, height }, limits.value);
  });

  const motion = shallowRef<Motion>();

  /**
   * `rest` is the value inside the limits, the only one that is stored. `view` is what is on
   * screen: the same, or rubber banded past a limit.
   */
  function frame({ handle, start, dx, dy }: Motion) {
    if (handle === "move") {
      const panel = base.value;
      const fit = (x: number, y: number) => fitRect({ ...panel, x, y }, limits.value);
      const min = fit(-Infinity, -Infinity);
      const max = fit(Infinity, Infinity);
      return {
        rest: fit(start.x + dx, start.y + dy),
        view: {
          x: band(start.x + dx, min.x, max.x, panel.width),
          y: band(start.y + dy, min.y, max.y, panel.height),
        },
      };
    }
    const rest = resizeRect(start, handle, dx, dy, limits.value);
    const view = { ...rest };
    const west = handle.includes("w");
    const north = handle.includes("n");
    if (west || handle.includes("e")) {
      const over = start.width + (west ? -dx : dx) - rest.width;
      view.width += rubber(over, rest.width);
      if (west) view.x += rest.width - view.width;
    }
    if (north || handle.includes("s")) {
      const over = start.height + (north ? -dy : dy) - rest.height;
      view.height += rubber(over, rest.height);
      if (north) view.y += rest.height - view.height;
    }
    return { rest, view };
  }

  const rect = computed<FloatingPanelRect>(() => {
    if (stage.value === "maximized") return { x: 0, y: 0, ...limits.value.viewport };
    // The 2px are the top and bottom border of the panel.
    const resting =
      stage.value === "minimized" ? { ...base.value, height: headerHeight.value + 2 } : base.value;
    return motion.value ? { ...resting, ...frame(motion.value).view } : resting;
  });

  // Only a stage change glides. A drag must follow the pointer with no delay.
  const gliding = ref(false);
  const glide = useTimeoutFn(() => (gliding.value = false), 260, { immediate: false });
  watch(stage, () => {
    cancel();
    gliding.value = true;
    glide.start();
  });

  const drag = shallowRef<{
    handle: FloatingPanelHandle;
    pointerId: number;
    pointer: FloatingPanelPoint;
    from: { dx: number; dy: number };
    samples: ReturnType<typeof tracker>;
    moved: boolean;
  }>();

  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  let animation = 0;
  const stopAnimation = () => animation && cancelAnimationFrame(animation);

  /** Drops the drag or spring. The panel goes to its stored value. */
  function cancel() {
    stopAnimation();
    animation = 0;
    drag.value = undefined;
    motion.value = undefined;
  }
  tryOnScopeDispose(stopAnimation);

  /** The last values written, to tell them from a change made outside. */
  let written: FloatingPanelRect | undefined;

  function commit(handle: FloatingPanelHandle, next: FloatingPanelRect) {
    written = next;
    if (handle !== "move") size.value = { width: next.width, height: next.height };
    position.value = { x: next.x, y: next.y };
  }

  // A new position or size from the app, or a new viewport, wins over a running spring.
  watch(
    () => [position.value?.x, position.value?.y, size.value?.width, size.value?.height],
    ([x, y, width, height]) => {
      if (!motion.value || drag.value || !written) return;
      const resized =
        motion.value.handle !== "move" && (width !== written.width || height !== written.height);
      if (resized || x !== written.x || y !== written.y) cancel();
    },
  );
  watch([viewport.width, viewport.height], () => {
    if (!drag.value) cancel();
  });

  /** Catches the panel where it is, and stores that place. */
  function halt() {
    if (!motion.value) return;
    const { handle } = motion.value;
    const next = fitRect({ ...base.value, ...frame(motion.value).view }, limits.value);
    cancel();
    commit(handle, next);
    return next;
  }

  const canDrag = (handle: FloatingPanelHandle) =>
    handle === "move"
      ? (props.draggable ?? true) && stage.value !== "maximized"
      : (props.resizable ?? true) && stage.value === "default";

  function apply(handle: FloatingPanelHandle, start: FloatingPanelRect, dx: number, dy: number) {
    // `base` has the size of the `default` stage, also while the panel is minimized.
    const next =
      handle === "move"
        ? fitRect({ ...base.value, x: start.x + dx, y: start.y + dy }, limits.value)
        : resizeRect(start, handle, dx, dy, limits.value);
    commit(handle, next);
  }

  function startDrag(event: PointerEvent, handle: FloatingPanelHandle) {
    if (event.button !== 0 || drag.value || !canDrag(handle)) return;
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture?.(event.pointerId);
    gliding.value = false;
    stopAnimation();
    // The same handle caught mid-spring carries on from where it is, past the limits or not.
    let next = motion.value;
    if (next?.handle === handle) commit(handle, frame(next).rest);
    else next = { handle, start: halt() ?? rect.value, dx: 0, dy: 0 };
    motion.value = next;
    const samples = tracker();
    samples.add(event.timeStamp, event.clientX, event.clientY);
    drag.value = {
      handle,
      pointerId: event.pointerId,
      pointer: { x: event.clientX, y: event.clientY },
      from: { dx: next.dx, dy: next.dy },
      samples,
      moved: false,
    };
  }

  function moveDrag(event: PointerEvent) {
    const held = drag.value;
    if (!held || !motion.value || event.pointerId !== held.pointerId) return;
    const coalesced = event.getCoalescedEvents?.() ?? [];
    for (const point of coalesced.length ? coalesced : [event]) {
      held.samples.add(point.timeStamp, point.clientX, point.clientY);
    }
    const x = event.clientX - held.pointer.x;
    const y = event.clientY - held.pointer.y;
    // A click that slips a few pixels is not a throw.
    held.moved ||= Math.hypot(x, y) > 6;
    motion.value = { ...motion.value, dx: held.from.dx + x, dy: held.from.dy + y };
    commit(held.handle, frame(motion.value).rest);
  }

  /** `pointerup` can throw the panel. `pointercancel` and lost capture only settle it. */
  function endDrag(event?: PointerEvent) {
    const held = drag.value;
    if (!held || (event && event.pointerId !== held.pointerId)) return;
    drag.value = undefined;
    const current = motion.value;
    // A click moves nothing, so it writes nothing.
    if (!current || (!current.dx && !current.dy)) return void (motion.value = undefined);

    const { handle, start } = current;
    const still = reducedMotion.value || (props.disableAnimation ?? false);
    const thrown = handle === "move" && held.moved && !still && event?.type === "pointerup";
    if (thrown) held.samples.add(event.timeStamp, event.clientX, event.clientY);
    const [vx, vy] = thrown ? held.samples.velocity(event.timeStamp) : [0, 0];

    const { rest, view } = frame(current);
    let next = rest;
    let dx = 0;
    let dy = 0;
    if (handle === "move") {
      next = fitRect(
        { ...base.value, x: view.x + project(vx), y: view.y + project(vy) },
        limits.value,
      );
      dx = next.x - start.x;
      dy = next.y - start.y;
    } else {
      // The pointer distance that lands exactly on the limit.
      if (handle.includes("e")) dx = next.width - start.width;
      if (handle.includes("w")) dx = start.width - next.width;
      if (handle.includes("s")) dy = next.height - start.height;
      if (handle.includes("n")) dy = start.height - next.height;
    }
    commit(handle, next);
    if (still) motion.value = undefined;
    else settle(current, spring(current.dx, dx, vx), spring(current.dy, dy, vy));
  }

  /** Springs on screen only: the resting value is stored already. */
  function settle(from: Motion, x: ReturnType<typeof spring>, y: ReturnType<typeof spring>) {
    const began = performance.now();
    const step = () => {
      const time = performance.now() - began;
      const [dx, dy] = [x(time), y(time)];
      if (dx.done && dy.done) return cancel();
      motion.value = { ...from, dx: dx.value, dy: dy.value };
      animation = requestAnimationFrame(step);
    };
    animation = requestAnimationFrame(step);
  }

  /** Arrow keys on a handle. `Shift` takes bigger steps. */
  function onArrowKey(event: KeyboardEvent, handle: FloatingPanelHandle) {
    if (event.target !== event.currentTarget || drag.value || !canDrag(handle)) return;
    const step = event.shiftKey ? 50 : 10;
    const delta = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    gliding.value = false;
    apply(handle, halt() ?? rect.value, delta[0]!, delta[1]!);
  }

  const dragging = computed(() => Boolean(drag.value));

  return { rect, header, gliding, dragging, startDrag, moveDrag, endDrag, onArrowKey };
}

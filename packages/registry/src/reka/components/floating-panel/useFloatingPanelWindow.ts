import { useElementSize, useTimeoutFn, useWindowSize } from "@vueuse/core";
import { computed, ref, shallowRef, watch } from "vue";
import type { Ref } from "vue";

import { fitRect, resizeRect } from "./geometry";
import type { Limits } from "./geometry";
import type {
  FloatingPanelEdge,
  FloatingPanelPoint,
  FloatingPanelProps,
  FloatingPanelRect,
  FloatingPanelSize,
  FloatingPanelStage,
} from "./types";

export type FloatingPanelHandle = "move" | FloatingPanelEdge;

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

  const rect = computed<FloatingPanelRect>(() => {
    if (stage.value === "maximized") return { x: 0, y: 0, ...limits.value.viewport };
    // The 2px are the top and bottom border of the panel.
    if (stage.value === "minimized") return { ...base.value, height: headerHeight.value + 2 };
    return base.value;
  });

  // Only a stage change glides. A drag must follow the pointer with no delay.
  const gliding = ref(false);
  const glide = useTimeoutFn(() => (gliding.value = false), 260, { immediate: false });
  watch(stage, () => {
    gliding.value = true;
    glide.start();
  });

  const drag = shallowRef<{
    handle: FloatingPanelHandle;
    pointer: FloatingPanelPoint;
    rect: FloatingPanelRect;
  }>();

  const canDrag = (handle: FloatingPanelHandle) =>
    handle === "move"
      ? (props.draggable ?? true) && stage.value !== "maximized"
      : (props.resizable ?? true) && stage.value === "default";

  function apply(handle: FloatingPanelHandle, start: FloatingPanelRect, dx: number, dy: number) {
    if (handle === "move") {
      // `base` has the size of the `default` stage, also while the panel is minimized.
      const next = fitRect({ ...base.value, x: start.x + dx, y: start.y + dy }, limits.value);
      position.value = { x: next.x, y: next.y };
      return;
    }
    const next = resizeRect(start, handle, dx, dy, limits.value);
    size.value = { width: next.width, height: next.height };
    position.value = { x: next.x, y: next.y };
  }

  function startDrag(event: PointerEvent, handle: FloatingPanelHandle) {
    if (event.button !== 0 || !canDrag(handle)) return;
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture?.(event.pointerId);
    gliding.value = false;
    drag.value = { handle, pointer: { x: event.clientX, y: event.clientY }, rect: rect.value };
  }

  function moveDrag(event: PointerEvent) {
    if (!drag.value) return;
    const { handle, pointer, rect: start } = drag.value;
    apply(handle, start, event.clientX - pointer.x, event.clientY - pointer.y);
  }

  function endDrag() {
    drag.value = undefined;
  }

  /** Arrow keys on a handle. `Shift` takes bigger steps. */
  function onArrowKey(event: KeyboardEvent, handle: FloatingPanelHandle) {
    if (event.target !== event.currentTarget || !canDrag(handle)) return;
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
    apply(handle, rect.value, delta[0]!, delta[1]!);
  }

  const dragging = computed(() => Boolean(drag.value));

  return { rect, header, gliding, dragging, startDrag, moveDrag, endDrag, onArrowKey };
}

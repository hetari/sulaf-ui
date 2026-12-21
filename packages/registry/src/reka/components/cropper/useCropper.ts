import { unrefElement, useElementSize, useEventListener, watchDebounced } from "@vueuse/core";
import type { MaybeComputedElementRef } from "@vueuse/core";
import { computed, reactive, ref, shallowRef, toValue, watch } from "vue";
import type { MaybeRefOrGetter, Ref } from "vue";

import {
  centeredRect,
  clamp,
  constrainRect,
  fitSize,
  handlePoint,
  resizeRect,
  rotatePoint,
  rotatedSize,
} from "./geometry";
import type {
  CropData,
  CroppedImageOptions,
  CroppedVideoOptions,
  CropperListeners,
  CropperOptions,
  Flip,
  HandlePosition,
  Point,
  Rect,
} from "./types";
import { useCropperGlide } from "./useCropperGlide";

const DEFAULTS = {
  cropShape: "rectangle",
  fit: "contain",
  minWidth: 40,
  minHeight: 40,
  maxWidth: Number.POSITIVE_INFINITY,
  maxHeight: Number.POSITIVE_INFINITY,
  defaultZoom: 1,
  minZoom: 1,
  maxZoom: 5,
  zoomStep: 0.1,
  defaultRotation: 0,
  defaultFlip: { horizontal: false, vertical: false } as Flip,
  nudgeStep: 1,
} as const;

/** State and actions of one cropper. Pass the result to `CropperRootProvider`. */
export function useCropper(
  options: MaybeRefOrGetter<CropperOptions> = {},
  listeners: CropperListeners = {},
) {
  const settings = computed(() => {
    const set = Object.entries(toValue(options)).filter(([, value]) => value !== undefined);
    return { ...DEFAULTS, ...(Object.fromEntries(set) as CropperOptions) };
  });

  const viewport = shallowRef<HTMLElement>();
  const media = shallowRef<HTMLImageElement | HTMLVideoElement>();
  const { width, height } = useElementSize(viewport, undefined, { box: "border-box" });
  const natural = ref({ width: 0, height: 0 });
  const ready = computed(() => Boolean(width.value && height.value && natural.value.width));

  // A controlled option wins over the internal value.
  const innerZoom = ref<number>();
  const zoom = computed(() => {
    const { zoom: controlled, defaultZoom, minZoom, maxZoom } = settings.value;
    return clamp(controlled ?? innerZoom.value ?? defaultZoom, minZoom, maxZoom);
  });
  const innerRotation = ref<number>();
  const rotation = computed(
    () => settings.value.rotation ?? innerRotation.value ?? settings.value.defaultRotation,
  );
  const innerFlip = ref<Flip>();
  const flip = computed(() => settings.value.flip ?? innerFlip.value ?? settings.value.defaultFlip);

  const limits = computed(() => {
    const { cropShape, aspectRatio, minWidth, minHeight, maxWidth, maxHeight } = settings.value;
    return {
      aspectRatio: cropShape === "circle" ? 1 : aspectRatio,
      minWidth,
      minHeight,
      maxWidth,
      maxHeight,
    };
  });

  const fixedRect = computed(() => {
    const area = { width: width.value, height: height.value };
    const size = settings.value.initialCrop ?? {
      width: area.width * 0.8,
      height: area.height * 0.8,
    };
    const bounds = { x: 0, y: 0, ...area };
    return constrainRect(
      centeredRect(area, fitSize(size, limits.value.aspectRatio)),
      bounds,
      limits.value,
    );
  });

  /** Screen pixels for each pixel of the source image, at the current zoom. */
  const zoomedScale = computed(() => {
    if (!ready.value) return 1;
    const image = natural.value;
    const fixed = settings.value.fixedCropArea;
    const area = fixed ? fixedRect.value : { width: width.value, height: height.value };
    const cover = fixed || settings.value.fit === "cover";
    const base = (cover ? Math.max : Math.min)(
      area.width / image.width,
      area.height / image.height,
    );
    return base * zoom.value;
  });

  const sizeAt = (scale: number) => ({
    width: natural.value.width * scale,
    height: natural.value.height * scale,
  });

  const rawOffset = ref<Point>({ x: 0, y: 0 });

  // Distance of the image center from the cropper center. A still crop area has its own limits.
  function withinView(scale: number): Point {
    const point = rawOffset.value;
    if (settings.value.fixedCropArea) return point;
    const box = rotatedSize(sizeAt(scale), rotation.value);
    const x = Math.abs(box.width - width.value) / 2;
    const y = Math.abs(box.height - height.value) / 2;
    return { x: clamp(point.x, -x, x), y: clamp(point.y, -y, y) };
  }

  /** The part of the cropper that the image covers. */
  const bounds = computed<Rect>(() => {
    const box = rotatedSize(sizeAt(zoomedScale.value), rotation.value);
    const center = withinView(zoomedScale.value);
    const left = (width.value - box.width) / 2 + center.x;
    const top = (height.value - box.height) / 2 + center.y;
    const x = Math.max(0, left);
    const y = Math.max(0, top);
    return {
      x,
      y,
      width: Math.min(width.value, left + box.width) - x,
      height: Math.min(height.value, top + box.height) - y,
    };
  });

  const innerCrop = ref<Rect>();
  const crop = computed<Rect>(() => {
    if (!ready.value) return { x: 0, y: 0, width: 0, height: 0 };
    if (settings.value.fixedCropArea) return fixedRect.value;
    const rect = settings.value.crop ?? innerCrop.value ?? bounds.value;
    return constrainRect(rect, bounds.value, limits.value);
  });

  /** Size that the image needs, along its own sides, to cover the crop area. */
  const needed = computed(() =>
    // A circle needs the same room at every angle.
    settings.value.cropShape === "circle"
      ? { width: crop.value.width, height: crop.value.height }
      : rotatedSize(crop.value, -rotation.value),
  );

  // The image zooms in past `zoom` when the crop area would show empty space.
  const scale = computed(() => {
    if (!ready.value) return zoomedScale.value;
    return Math.max(
      zoomedScale.value,
      needed.value.width / natural.value.width,
      needed.value.height / natural.value.height,
    );
  });

  const imageSize = computed(() => sizeAt(scale.value));

  const offset = computed<Point>(() => {
    const point = withinView(scale.value);
    if (!ready.value) return point;
    // Clamp in the frame of the image, so that no corner of the crop area leaves it.
    const centerX = crop.value.x + crop.value.width / 2 - width.value / 2;
    const centerY = crop.value.y + crop.value.height / 2 - height.value / 2;
    const slack = (image: number, size: number) => Math.max(0, image - size) / 2;
    const x = slack(imageSize.value.width, needed.value.width);
    const y = slack(imageSize.value.height, needed.value.height);
    const local = rotatePoint({ x: point.x - centerX, y: point.y - centerY }, -rotation.value);
    const moved = rotatePoint(
      { x: clamp(local.x, -x, x), y: clamp(local.y, -y, y) },
      rotation.value,
    );
    return { x: centerX + moved.x, y: centerY + moved.y };
  });

  function initialRect(): Rect {
    if (settings.value.initialCrop) return settings.value.initialCrop;
    const area = bounds.value;
    const size = fitSize(
      { width: area.width * 0.8, height: area.height * 0.8 },
      limits.value.aspectRatio,
    );
    const rect = centeredRect(area, size);
    return { ...rect, x: rect.x + area.x, y: rect.y + area.y };
  }

  // Not on every `ready`: a cropper that was hidden keeps its crop area.
  let initialized = "";
  watch([ready, natural, () => limits.value.aspectRatio], ([isReady, size, aspectRatio]) => {
    const key = `${size.width}x${size.height}:${aspectRatio}`;
    if (!isReady || key === initialized) return;
    initialized = key;
    innerCrop.value = initialRect();
  });

  // Keep the crop area on the same part of the image when the cropper changes size.
  // A hidden cropper has no size, so compare with the last real one.
  let measured = { width: 0, height: 0 };
  watch([width, height], ([newWidth, newHeight]) => {
    if (!newWidth || !newHeight) return;
    const { width: oldWidth, height: oldHeight } = measured;
    measured = { width: newWidth, height: newHeight };
    const rect = innerCrop.value;
    const image = natural.value;
    if (!rect || !oldWidth || !image.width) return;
    // The image scale changes by the ratio of the sides that fit it, not of the cropper.
    const fit = settings.value.fit === "cover" ? Math.max : Math.min;
    const scaleAt = (w: number, h: number) => fit(w / image.width, h / image.height);
    const ratio = scaleAt(newWidth, newHeight) / scaleAt(oldWidth, oldHeight);
    const from = rawOffset.value;
    const to = { x: (from.x * newWidth) / oldWidth, y: (from.y * newHeight) / oldHeight };
    // The crop area keeps its place in the frame of the image, which moves with its center.
    innerCrop.value = {
      x: newWidth / 2 + to.x + (rect.x - oldWidth / 2 - from.x) * ratio,
      y: newHeight / 2 + to.y + (rect.y - oldHeight / 2 - from.y) * ratio,
      width: rect.width * ratio,
      height: rect.height * ratio,
    };
    rawOffset.value = to;
  });

  const cropData = computed<CropData>(() => {
    const rect = crop.value;
    const box = rotatedSize(natural.value, rotation.value);
    const centerX = rect.x + rect.width / 2 - width.value / 2 - offset.value.x;
    const centerY = rect.y + rect.height / 2 - height.value / 2 - offset.value.y;
    return {
      x: box.width / 2 + (centerX - rect.width / 2) / scale.value,
      y: box.height / 2 + (centerY - rect.height / 2) / scale.value,
      width: rect.width / scale.value,
      height: rect.height / scale.value,
      rotation: rotation.value,
      flip: flip.value,
    };
  });

  watchDebounced(
    () => (ready.value ? JSON.stringify(cropData.value) : ""),
    (data) => data && listeners.onCropComplete?.(cropData.value),
    { debounce: 150 },
  );

  function setCrop(rect: Rect) {
    if (settings.value.disabled || settings.value.fixedCropArea || !ready.value) return;
    const next = constrainRect(rect, bounds.value, limits.value);
    innerCrop.value = next;
    listeners.onUpdateCrop?.(next);
  }

  function resize(handle: HandlePosition, point: Point) {
    setCrop(resizeRect(crop.value, handle, point, bounds.value, limits.value));
  }

  function moveBy(x: number, y: number) {
    setCrop({ ...crop.value, x: crop.value.x + x, y: crop.value.y + y });
  }

  function panBy(x: number, y: number) {
    if (settings.value.disabled) return;
    rawOffset.value = { x: offset.value.x + x, y: offset.value.y + y };
  }

  /** `origin` is a point from the cropper center that stays still. */
  function setZoom(value: number, origin: Point = { x: 0, y: 0 }) {
    if (settings.value.disabled) return;
    const next = clamp(value, settings.value.minZoom, settings.value.maxZoom);
    if (next === zoom.value) return;
    const ratio = next / zoom.value;
    rawOffset.value = {
      x: origin.x + (offset.value.x - origin.x) * ratio,
      y: origin.y + (offset.value.y - origin.y) * ratio,
    };
    innerZoom.value = next;
    listeners.onUpdateZoom?.(next);
  }

  function setRotation(degrees: number) {
    if (settings.value.disabled) return;
    const next = ((degrees % 360) + 360) % 360;
    // The image turns around the center of the crop area.
    const rect = crop.value;
    const x = rect.x + rect.width / 2 - width.value / 2;
    const y = rect.y + rect.height / 2 - height.value / 2;
    const from = { x: offset.value.x - x, y: offset.value.y - y };
    const turned = rotatePoint(from, next - rotation.value);
    if (ready.value) rawOffset.value = { x: x + turned.x, y: y + turned.y };
    innerRotation.value = next;
    listeners.onUpdateRotation?.(next);
  }

  function setFlip(value: Partial<Flip>) {
    if (settings.value.disabled) return;
    const next = { ...flip.value, ...value };
    innerFlip.value = next;
    listeners.onUpdateFlip?.(next);
  }

  function reset() {
    const { defaultZoom, defaultRotation, defaultFlip } = settings.value;
    setZoom(defaultZoom);
    setRotation(defaultRotation);
    setFlip(defaultFlip);
    rawOffset.value = { x: 0, y: 0 };
    setCrop(initialRect());
    glide.afterChange();
  }

  /** Draws the current frame of the crop on `canvas`, at the size of the source. */
  function draw(
    canvas: HTMLCanvasElement,
    data: CropData,
    source = media.value,
    image = natural.value,
  ) {
    const context = canvas.getContext("2d");
    if (!context || !source) return;
    context.save();
    context.clearRect(0, 0, canvas.width, canvas.height);
    if (settings.value.cropShape === "circle") {
      context.beginPath();
      context.ellipse(
        canvas.width / 2,
        canvas.height / 2,
        canvas.width / 2,
        canvas.height / 2,
        0,
        0,
        Math.PI * 2,
      );
      context.clip();
    }
    const box = rotatedSize(image, data.rotation);
    context.translate(box.width / 2 - data.x, box.height / 2 - data.y);
    context.rotate((data.rotation * Math.PI) / 180);
    context.scale(data.flip.horizontal ? -1 : 1, data.flip.vertical ? -1 : 1);
    context.drawImage(source, -image.width / 2, -image.height / 2, image.width, image.height);
    context.restore();
  }

  function createCanvas(data: CropData) {
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(data.width));
    canvas.height = Math.max(1, Math.round(data.height));
    return canvas;
  }

  // Both exports throw for a file from another origin without `crossorigin="anonymous"`.
  function getCroppedImage({ type = "image/png", quality }: CroppedImageOptions = {}) {
    if (!ready.value) return Promise.resolve(null);
    const data = cropData.value;
    const canvas = createCanvas(data);
    draw(canvas, data);
    return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
  }

  const saving = ref(false);

  class ExportError extends Error {}

  /** Resolves on `type`. Rejects when the target fails or `signal` aborts. */
  const wait = (target: EventTarget, type: string, signal: AbortSignal) =>
    new Promise<void>((resolve, reject) => {
      const off = () => {
        target.removeEventListener(type, done);
        target.removeEventListener("error", fail);
        signal.removeEventListener("abort", fail);
      };
      const done = () => (off(), resolve());
      const fail = () => (off(), reject(new ExportError("The video export failed.")));
      target.addEventListener(type, done);
      target.addEventListener("error", fail);
      signal.addEventListener("abort", fail);
      if (signal.aborted) fail();
    });

  /**
   * Plays the video once from the start and records the crop. It has no sound.
   * Gives `null` when the video cannot be recorded, or when the media changes meanwhile.
   */
  async function getCroppedVideo({ type, fps = 30 }: CroppedVideoOptions = {}) {
    const video = media.value;
    if (!(video instanceof HTMLVideoElement) || !ready.value || saving.value) return null;
    saving.value = true;
    // The video, its size and the crop area at the start are used for the whole export.
    const data = cropData.value;
    const size = natural.value;
    const canvas = createCanvas(data);
    const { loop, muted, paused, currentTime } = video;
    const abort = new AbortController();
    const stopWatching = watch(media, (current) => current !== video && abort.abort());
    let recorder: MediaRecorder | undefined;
    let stream: MediaStream | undefined;
    let frame = 0;
    const tick = () => {
      draw(canvas, data, video, size);
      frame = requestAnimationFrame(tick);
    };
    try {
      video.pause();
      video.loop = false;
      video.muted = true;
      if (video.currentTime > 0) {
        const seeked = wait(video, "seeked", abort.signal);
        video.currentTime = 0;
        await seeked;
      }
      stream = canvas.captureStream(fps);
      recorder = new MediaRecorder(stream, { mimeType: type });
      const chunks: Blob[] = [];
      recorder.addEventListener("dataavailable", (event) => chunks.push(event.data));
      const stopped = wait(recorder, "stop", abort.signal);
      const ended = wait(video, "ended", abort.signal);
      // A failed wait that nothing awaits yet must not be an unhandled rejection.
      stopped.catch(() => {});
      ended.catch(() => {});
      await video.play();
      recorder.start();
      tick();
      await ended;
      recorder.stop();
      await stopped;
      return new Blob(chunks, { type: recorder.mimeType });
    } catch (error) {
      if (error instanceof ExportError) return null;
      throw error;
    } finally {
      stopWatching();
      abort.abort();
      cancelAnimationFrame(frame);
      if (recorder && recorder.state !== "inactive") recorder.stop();
      stream?.getTracks().forEach((track) => track.stop());
      Object.assign(video, { loop, muted, currentTime });
      if (paused) video.pause();
      else void video.play();
      saving.value = false;
    }
  }

  /** Downloads the cropped image or video. */
  async function save(fileName = "cropped") {
    const isVideo = media.value instanceof HTMLVideoElement;
    const blob = await (isVideo ? getCroppedVideo() : getCroppedImage());
    if (!blob) return;
    // `video/webm;codecs=vp9` gives `webm`.
    const extension = blob.type.split(";")[0]!.split("/")[1];
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${fileName}.${extension}`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  // Pointers that drag the image or the crop area. Two pointers pinch.
  const pointers = new Map<number, Point>();
  let moving = false;
  const dragging = ref(false);
  const glide = useCropperGlide({
    natural,
    rotation,
    flip,
    crop,
    offset,
    imageSize,
    dragging,
  });
  // The crop area before the limits, so that a drag past an edge does not drift.
  let dragRect: Rect | undefined;

  function onPointerDown(event: PointerEvent, action: "move" | "pan") {
    // A handle calls `preventDefault`, so its press is not a drag of the image.
    if (event.defaultPrevented || settings.value.disabled || event.button !== 0) return;
    event.preventDefault();
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture(event.pointerId);
    target.focus({ preventScroll: true });
    moving = action === "move" && !settings.value.fixedCropArea;
    dragRect = crop.value;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    dragging.value = true;
  }

  function fromCenter(x: number, y: number): Point {
    const box = viewport.value!.getBoundingClientRect();
    return { x: x - box.left - box.width / 2, y: y - box.top - box.height / 2 };
  }

  function onPointerMove(event: PointerEvent) {
    const last = pointers.get(event.pointerId);
    if (!last) return;
    const next = { x: event.clientX, y: event.clientY };
    const dx = next.x - last.x;
    const dy = next.y - last.y;
    const other = [...pointers].find(([id]) => id !== event.pointerId)?.[1];
    pointers.set(event.pointerId, next);

    if (other) {
      const before = Math.hypot(last.x - other.x, last.y - other.y);
      const after = Math.hypot(next.x - other.x, next.y - other.y);
      if (before) {
        const middle = fromCenter((next.x + other.x) / 2, (next.y + other.y) / 2);
        setZoom((zoom.value * after) / before, middle);
      }
      panBy(dx / 2, dy / 2);
    } else if (moving && dragRect) {
      dragRect = { ...dragRect, x: dragRect.x + dx, y: dragRect.y + dy };
      setCrop(dragRect);
    } else {
      panBy(dx, dy);
    }
  }

  function onPointerUp(event: PointerEvent) {
    pointers.delete(event.pointerId);
    dragging.value = pointers.size > 0;
  }

  /** Angle of the pointer around the center of the crop area, in degrees. */
  function angleAt(event: PointerEvent) {
    const rect = crop.value;
    const point = fromCenter(event.clientX, event.clientY);
    const x = point.x - (rect.x + rect.width / 2 - width.value / 2);
    const y = point.y - (rect.y + rect.height / 2 - height.value / 2);
    return (Math.atan2(y, x) * 180) / Math.PI;
  }

  let turn: { id: number; angle: number; degrees: number } | undefined;

  function onRotateStart(event: PointerEvent) {
    if (settings.value.disabled || event.button !== 0) return;
    event.preventDefault();
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture(event.pointerId);
    target.focus({ preventScroll: true });
    turn = { id: event.pointerId, angle: angleAt(event), degrees: rotation.value };
    dragging.value = true;
  }

  /** Shift snaps to steps of 15 degrees. */
  function onRotateMove(event: PointerEvent) {
    if (turn?.id !== event.pointerId) return;
    const angle = angleAt(event);
    // The shortest way from the last angle, so that a full turn does not jump.
    turn.degrees += ((angle - turn.angle + 540) % 360) - 180;
    turn.angle = angle;
    const step = event.shiftKey ? 15 : 1;
    setRotation(Math.round(turn.degrees / step) * step);
  }

  function onRotateEnd(event: PointerEvent) {
    if (turn?.id !== event.pointerId) return;
    turn = undefined;
    dragging.value = false;
  }

  const ARROWS: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
  };

  const ZOOM_KEYS: Record<string, number> = { "+": 1, "=": 1, "-": -1 };

  function onKeyDown(event: KeyboardEvent) {
    // A handle calls `preventDefault` for its own arrow keys.
    if (event.defaultPrevented || settings.value.disabled) return;
    const arrow = ARROWS[event.key];
    const zoomBy = ZOOM_KEYS[event.key];
    if (arrow) {
      const step = settings.value.nudgeStep * (event.shiftKey ? 10 : 1);
      const move = settings.value.fixedCropArea ? panBy : moveBy;
      move(arrow[0] * step, arrow[1] * step);
    } else if (zoomBy && !event.ctrlKey && !event.metaKey) {
      setZoom(zoom.value + zoomBy * settings.value.zoomStep);
    } else {
      return;
    }
    event.preventDefault();
  }

  useEventListener(
    viewport,
    "wheel",
    (event: WheelEvent) => {
      const { disabled, zoomStep, minZoom, maxZoom } = settings.value;
      const next = clamp(zoom.value - Math.sign(event.deltaY) * zoomStep, minZoom, maxZoom);
      // The page still scrolls when the zoom cannot change.
      if (disabled || next === zoom.value) return;
      event.preventDefault();
      setZoom(next, fromCenter(event.clientX, event.clientY));
    },
    { passive: false },
  );

  function readSize() {
    const element = media.value;
    // Without media the cropper is not ready.
    let size = { width: 0, height: 0 };
    if (element) {
      size =
        "videoWidth" in element
          ? { width: element.videoWidth, height: element.videoHeight }
          : { width: element.naturalWidth, height: element.naturalHeight };
    }
    if (size.width === natural.value.width && size.height === natural.value.height) return;
    natural.value = size;
  }

  useEventListener(media, ["load", "loadedmetadata"], readSize);

  const element = (target: Ref<HTMLElement | undefined>, value: unknown) => {
    target.value = unrefElement(value as MaybeComputedElementRef) as HTMLElement | undefined;
  };

  return reactive({
    settings,
    ready,
    dragging,
    gliding: glide.gliding,
    zoom,
    rotation,
    flip,
    crop,
    cropData,
    offset,
    imageSize,
    angle: glide.angle,
    layoutSize: glide.layoutSize,
    viewportSize: computed(() => ({ width: width.value, height: height.value })),
    bounds,
    handlePoint: (handle: HandlePosition) => handlePoint(crop.value, handle),
    setCrop,
    resize,
    moveBy,
    panBy,
    setZoom,
    zoomBy: (delta: number) => setZoom(zoom.value + delta),
    setRotation,
    rotateBy: (degrees: number) => setRotation(rotation.value + degrees),
    setFlip,
    flipHorizontally: () => setFlip({ horizontal: !flip.value.horizontal }),
    flipVertically: () => setFlip({ vertical: !flip.value.vertical }),
    reset,
    getCroppedImage,
    getCroppedVideo,
    save,
    saving,
    setViewport: (value: unknown) => element(viewport, value),
    setMedia: (value: unknown) => {
      element(media as Ref<HTMLElement | undefined>, value);
      // A cached image can load before the listener is added.
      readSize();
    },
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onKeyDown,
    onRotateStart,
    onRotateMove,
    onRotateEnd,
  });
}

export type UseCropperReturn = ReturnType<typeof useCropper>;

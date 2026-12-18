import type { PrimitiveProps, SliderAreaThumbProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type Point = { x: number; y: number };

export type Size = { width: number; height: number };

/** A box in pixels. */
export type Rect = Point & Size;

export type Flip = { horizontal: boolean; vertical: boolean };

export type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

export type HandlePosition = "top" | "bottom" | "left" | "right" | CornerPosition;

/** The crop in pixels of the source image, after rotation and flip. */
export type CropData = Rect & { rotation: number; flip: Flip };

export type CroppedImageOptions = {
  /** Image format. Default `image/png`. */
  type?: string;
  /** From 0 to 1, for `image/jpeg` and `image/webp`. */
  quality?: number;
};

export type CroppedVideoOptions = {
  /** Video format, such as `video/webm`. The browser picks one by default. */
  type?: string;
  /** Frames per second. Default 30. */
  fps?: number;
};

export type CropperOptions = {
  /** Width divided by height. Free when not set. */
  aspectRatio?: number;
  /** A circle always has a ratio of 1. */
  cropShape?: "rectangle" | "circle";
  /** The image moves and the crop area stays still. */
  fixedCropArea?: boolean;
  /** How the image fills the cropper at a zoom of 1. */
  fit?: "contain" | "cover";
  /** Turns off all input. */
  disabled?: boolean;
  /** Controlled crop area, in pixels of the cropper. Use with `v-model:crop`. */
  crop?: Rect;
  /** Crop area at start and after a reset. */
  initialCrop?: Rect;
  /** Smallest crop area. */
  minWidth?: number;
  /** Smallest crop area. */
  minHeight?: number;
  /** Largest crop area. */
  maxWidth?: number;
  /** Largest crop area. */
  maxHeight?: number;
  /** Controlled zoom. Use with `v-model:zoom`. */
  zoom?: number;
  /** Zoom at start. */
  defaultZoom?: number;
  /** Zoom limits. */
  minZoom?: number;
  /** Zoom limits. */
  maxZoom?: number;
  /** Zoom change for one step of the mouse wheel. */
  zoomStep?: number;
  /** Controlled rotation in degrees. Use with `v-model:rotation`. */
  rotation?: number;
  /** Rotation at start. */
  defaultRotation?: number;
  /** Controlled flip. Use with `v-model:flip`. */
  flip?: Flip;
  /** Flip at start. */
  defaultFlip?: Flip;
  /** Pixels that an arrow key moves the crop area. Shift moves ten times as far. */
  nudgeStep?: number;
};

export type CropperListeners = {
  onUpdateCrop?: (crop: Rect) => void;
  onUpdateZoom?: (zoom: number) => void;
  onUpdateRotation?: (rotation: number) => void;
  onUpdateFlip?: (flip: Flip) => void;
  onCropComplete?: (data: CropData) => void;
};

export type CropperEmits = {
  /** The user or a method changed the crop area. */
  "update:crop": [crop: Rect];
  /** The zoom changed. */
  "update:zoom": [zoom: number];
  /** The rotation changed. */
  "update:rotation": [rotation: number];
  /** The flip changed. */
  "update:flip": [flip: Flip];
  /** The result changed. Fires once the changes stop. */
  cropComplete: [data: CropData];
};

export type CropperRootProviderProps = PrimitiveProps & {
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};

export type CropperProps = CropperOptions & CropperRootProviderProps;

export type CropperFileProps = PrimitiveProps & {
  /** URL of the image or video to crop. */
  src: string;
  class?: HTMLAttributes["class"];
};

export type CropperSelectionProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

export type CropperHandleProps = SliderAreaThumbProps & {
  /** Side or corner that the handle resizes. */
  position: HandlePosition;
  /** A drag just outside a corner handle rotates the image. */
  rotatable?: boolean;
  class?: HTMLAttributes["class"];
};

export type CropperRotateHandleProps = PrimitiveProps & {
  /** Corner that the area sits on. */
  position: CornerPosition;
  class?: HTMLAttributes["class"];
};

export type CropperGridProps = PrimitiveProps & {
  /** Direction of the two lines. */
  axis?: "horizontal" | "vertical";
  class?: HTMLAttributes["class"];
};

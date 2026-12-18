import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type {
  DialogCloseProps,
  DialogContentProps,
  DialogRootProps,
  DialogTitleProps,
  DialogTriggerProps,
  PrimitiveProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

export interface FloatingPanelPoint {
  x: number;
  y: number;
}

export interface FloatingPanelSize {
  width: number;
  height: number;
}

export type FloatingPanelRect = FloatingPanelPoint & FloatingPanelSize;

export type FloatingPanelStage = "default" | "minimized" | "maximized";

/** The sides a resize handle moves, as compass points. */
export type FloatingPanelEdge = "n" | "e" | "s" | "w" | "ne" | "se" | "sw" | "nw";

export interface FloatingPanelProps extends Omit<DialogRootProps, "modal"> {
  /**
   * A unique key that keeps the panel on screen after its page unmounts, until it is closed or
   * the app reloads. Needs `FloatingPanelOutlet` in the app root. Read once.
   */
  persist?: string;
  /** Distance from the top left of the viewport, in px. Use with `v-model:position`. */
  position?: FloatingPanelPoint;
  /** Start position. Default: the center of the viewport. */
  defaultPosition?: FloatingPanelPoint;
  /** Width and height in px. Use with `v-model:size`. */
  size?: FloatingPanelSize;
  /** Start size. */
  defaultSize?: FloatingPanelSize;
  /** Normal, minimized or maximized. Use `v-model:stage`. */
  stage?: FloatingPanelStage;
  /** Start stage. */
  defaultStage?: FloatingPanelStage;
  /** Smallest size a resize can reach. */
  minSize?: FloatingPanelSize;
  /** Largest size a resize can reach. Default: the viewport. */
  maxSize?: FloatingPanelSize;
  /** Lets the header move the panel. */
  draggable?: boolean;
  /** Shows the resize handles, and lets a double click on the header maximize. */
  resizable?: boolean;
  /** Lets part of the panel leave the viewport. */
  allowOverflow?: boolean;
  /** Closes the panel on `Escape` while focus is inside it. */
  closeOnEscape?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
}

/** The values with a `v-model`. */
export interface FloatingPanelState {
  open?: boolean;
  position?: FloatingPanelPoint;
  size?: FloatingPanelSize;
  stage?: FloatingPanelStage;
}

export type FloatingPanelEmits = {
  "update:open": [open: boolean];
  "update:position": [position: FloatingPanelPoint];
  "update:size": [size: FloatingPanelSize];
  "update:stage": [stage: FloatingPanelStage];
};

export interface FloatingPanelTriggerProps extends DialogTriggerProps {}

export interface FloatingPanelContentProps extends DialogContentProps {
  /** Element or selector the panel moves to. Default: `ConfigProvider` `teleportTo`, or `body`. */
  to?: string | HTMLElement;
  /** Renders the panel where you write it. */
  disablePortal?: boolean;
  class?: HTMLAttributes["class"];
}

export interface FloatingPanelHeaderProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface FloatingPanelTitleProps extends DialogTitleProps {
  class?: HTMLAttributes["class"];
}

export interface FloatingPanelBodyProps {
  class?: HTMLAttributes["class"];
}

export interface FloatingPanelButtonProps {
  variant?: ButtonVariants["variant"];
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export interface FloatingPanelCloseProps extends DialogCloseProps, FloatingPanelButtonProps {}

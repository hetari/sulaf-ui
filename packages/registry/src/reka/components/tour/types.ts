import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { MaybeElement } from "@vueuse/core";
import type {
  FocusOutsideEvent,
  PointerDownOutsideEvent,
  PopoverContentEmits,
  PrimitiveProps,
} from "reka-ui";
import type { ComputedRef, HTMLAttributes, Ref, ShallowRef } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

export type TourSide = "top" | "right" | "bottom" | "left";
export type TourAlign = "start" | "center" | "end";

/** Room to keep around the target when the page scrolls to it, in px. */
export interface TourScrollOffset {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

/** A CSS selector, or an element or component. Leave it out to center the step. */
export type TourTarget = string | MaybeElement | null;

export type TourProps = {
  /** Controls the tour. Use `v-model:open`. */
  open?: boolean;
  /** Open state at start. */
  defaultOpen?: boolean;
  /** Index of the current step. Use `v-model:value`. */
  value?: number;
  /** Index of the step at start. The tour goes back to it on close. */
  defaultValue?: number;
  /** Blocks the page and keeps focus in the step. */
  modal?: boolean;
  /** A click outside the step closes the tour. */
  dismissible?: boolean;
  /** Space around the highlighted element, in px. */
  spotlightPadding?: number;
  /** Scrolls the target into view when the step changes. */
  autoScroll?: boolean;
  /** Default `side` of a step. */
  side?: TourSide;
  /** Default `sideOffset` of a step, in px. */
  sideOffset?: number;
  /** Default `align` of a step. */
  align?: TourAlign;
  /** Default `alignOffset` of a step, in px. */
  alignOffset?: number;
  /** How the page scrolls to the target. Smooth by default, and instant with motion off. */
  scrollBehavior?: ScrollBehavior;
  /** Room to keep around the target when the page scrolls to it. */
  scrollOffset?: TourScrollOffset;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
};

export type TourEmits = PopoverContentEmits & {
  /** The tour opened or closed. */
  "update:open": [open: boolean];
  /** The current step changed. */
  "update:value": [value: number];
  /** The user finished the last step. */
  complete: [];
  /** The user pressed `TourSkip`. */
  skip: [];
};

export type TourStepProps = WithClass & {
  /** The element to highlight. Leave it out, or use a selector with no match, to center the step. */
  target?: TourTarget;
  /** The step cannot be skipped or dismissed. The user must go on with `TourNext`. */
  required?: boolean;
  /** Side of the target. Defaults to the `side` of `Tour`. */
  side?: TourSide;
  /** Distance from the target, in px. Defaults to the `sideOffset` of `Tour`. */
  sideOffset?: number;
  /** Alignment on the target. Defaults to the `align` of `Tour`. */
  align?: TourAlign;
  /** Shift along the target, in px. Defaults to the `alignOffset` of `Tour`. */
  alignOffset?: number;
  /** Elements that the step stays inside. */
  collisionBoundary?: Element | null | (Element | null)[];
  /** Space to keep from the edge of the boundary, in px. */
  collisionPadding?: number | Partial<Record<TourSide, number>>;
  /** Space to keep between the arrow and the corner of the step, in px. */
  arrowPadding?: number;
  /** `partial` lets the step leave the target when it is shifted, `always` keeps it on the target. */
  sticky?: "partial" | "always";
  /** Hides the step when the target is out of view. */
  hideWhenDetached?: boolean;
  /** Moves and flips the step so it stays in view. */
  avoidCollisions?: boolean;
  /** Where to teleport the step. */
  to?: string | HTMLElement;
};

export type TourStepEmits = {
  /** The step became the current step. */
  enter: [];
  /** The step stopped being the current step. */
  leave: [];
};

export type TourSpotlightProps = PrimitiveProps &
  WithClass & {
    /** Where to teleport the overlay. */
    to?: string | HTMLElement;
  };

export type TourSpotlightRingProps = TourSpotlightProps;

export type TourArrowProps = WithClass & {
  width?: number;
  height?: number;
};

export type TourPartProps = PrimitiveProps & WithClass;

export type TourButtonProps = PrimitiveProps &
  WithClass & {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  };

/** A step as the root keeps it. */
export interface TourStepRecord {
  target: () => TourTarget | undefined;
  required: () => boolean;
  /** The place of the step in the page. */
  node: () => Node | undefined;
}

/** State that `Tour` shares with its parts. */
export interface TourContext {
  open: Ref<boolean>;
  /** `open`, but only after mount, so the server and the first client render match. */
  visible: ComputedRef<boolean>;
  /** Like `visible`, but also while the last step fades out. */
  shown: ComputedRef<boolean>;
  /** Index of the current step. Change it with `goTo`. */
  value: ComputedRef<number>;
  total: ComputedRef<number>;
  isFirst: ComputedRef<boolean>;
  isLast: ComputedRef<boolean>;
  modal: ComputedRef<boolean>;
  disableAnimation: ComputedRef<boolean>;
  /** The parts may move. `false` with `disableAnimation` or reduced motion. */
  animated: ComputedRef<boolean>;
  side: ComputedRef<TourSide>;
  sideOffset: ComputedRef<number>;
  align: ComputedRef<TourAlign>;
  alignOffset: ComputedRef<number>;
  /** The element of the current step. `null` when the step is centered. */
  targetElement: Readonly<ShallowRef<HTMLElement | null>>;
  /** The area to highlight, in viewport pixels. */
  spotlightRect: ComputedRef<{ x: number; y: number; width: number; height: number } | null>;
  clipPath: ComputedRef<string | undefined>;
  steps: Readonly<ShallowRef<TourStepRecord[]>>;
  registerStep: (step: TourStepRecord) => () => void;
  /** Tells the root that a step is on screen. Returns a function to call when it is gone. */
  showStep: () => () => void;
  /** Where the step before was on screen, so the next one can glide from there. */
  lastStepBox: ShallowRef<DOMRect | null>;
  /** Puts the steps in the order of the page. */
  sortSteps: () => void;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  /** Closes the tour. */
  close: () => void;
  /** Emits `skip` and closes the tour. */
  skip: () => void;
  /** Whether the current step is `required`. */
  required: ComputedRef<boolean>;
  contentHandlers: {
    onEscapeKeyDown: (event: KeyboardEvent) => void;
    onPointerDownOutside: (event: PointerDownOutsideEvent) => void;
    onFocusOutside: (event: FocusOutsideEvent) => void;
    onInteractOutside: (event: PointerDownOutsideEvent | FocusOutsideEvent) => void;
    onOpenAutoFocus: (event: Event) => void;
    onCloseAutoFocus: (event: Event) => void;
  };
}

/** State that `TourStep` shares with its parts. */
export interface TourStepContext {
  index: ComputedRef<number>;
  /** The step has no element to point at. */
  centered: ComputedRef<boolean>;
  titleId: string;
  descriptionId: string;
  /** The arrow element, for Floating UI. */
  arrowEl: ShallowRef<HTMLElement | null>;
  /** The side of the target that the step ended up on. */
  side: ComputedRef<TourSide>;
  arrowX: ComputedRef<number | undefined>;
  arrowY: ComputedRef<number | undefined>;
  /** The arrow cannot point at the middle of the target. */
  hideArrow: ComputedRef<boolean>;
}
